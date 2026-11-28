"""Explora València: descarga de OpenStreetMap (Overpass) los servicios y el transporte de la ciudad
y escribe un JSON por categoría en public/datos/explora/ más un índice con los totales.

Uso:  python datos/procesar_explora.py            (usa la caché de datos/raw si existe)
      python datos/procesar_explora.py --descargar (vuelve a pedirlo todo a Overpass)

Las categorías (nombre, grupo, color) se definen en src/explora.js; aquí solo están las reglas que
deciden a qué categoría va cada elemento de OSM. Los id tienen que coincidir.

Fuente: © colaboradores de OpenStreetMap (ODbL).
"""
import json
import re
import sys
import time
from datetime import date
from pathlib import Path

import requests
from shapely.geometry import LineString

RAIZ = Path(__file__).resolve().parent.parent
RAW = RAIZ / "datos" / "raw"
SALIDA = RAIZ / "public" / "datos" / "explora"
# Lista propia por categoría: [{"nombre", "detalle", "c": [lon, lat], "enlace"?}]
PROPIOS = RAIZ / "datos" / "propios"

# Mismo encuadre que el mapa de edificios (MapasDatos/datos/procesar_valencia.py)
S, W, N, E = 39.405, -0.445, 39.525, -0.300
BBOX = f"({S},{W},{N},{E})"
# las líneas se recortan algo más lejos para que no acaben de golpe en el borde
BBOX_LINEAS = f"({S - 0.03},{W - 0.04},{N + 0.03},{E + 0.03})"

SERVIDORES = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

CONSULTA_PUNTOS = f"""[out:json][timeout:240];
(
  nwr["amenity"~"^(pharmacy|hospital|clinic|atm|bank|post_office|marketplace|library|theatre|cinema|bicycle_rental|arts_centre|community_centre)$"]{BBOX};
  nwr["shop"~"^(bakery|pastry|greengrocer|butcher|seafood|deli|books|hardware|doityourself)$"]{BBOX};
  nwr["tourism"="museum"]{BBOX};
  node["highway"="bus_stop"]{BBOX};
  nwr["railway"~"^(station|halt|tram_stop)$"]{BBOX};
);
out center tags;
"""

# Relaciones sin geometría + cada way una sola vez (las rutas de autobús comparten muchas calles):
# mucho más ligero que "out geom" sobre las relaciones, que repite la geometría en cada ruta
# Juegos: tiendas de TCG, rol, wargames y modelismo; ludotecas y locales de juego de mesa.
# Consulta aparte (con su propia caché) para poder añadirla sin volver a bajar todo lo demás.
CONSULTA_JUEGOS = f"""[out:json][timeout:180];
(
  nwr["shop"~"^(games|hobby|model|anime|comic)$"]{BBOX};
  nwr["amenity"="toy_library"]{BBOX};
  nwr["shop"]["name"~"ludotec|juegos|jocs|board ?game|wargam|warhammer|magic|tcg",i]{BBOX};
  nwr["amenity"~"^(cafe|bar|pub|community_centre|social_centre|social_facility|kindergarten)$"]["name"~"ludotec|juegos de mesa|jocs de taula|board ?game",i]{BBOX};
  nwr["leisure"]["name"~"ludotec|juegos|board ?game",i]{BBOX};
);
out center tags;
"""

CONSULTA_LINEAS = f"""[out:json][timeout:240];
(
  relation["type"="route"]["route"~"^(subway|light_rail|tram)$"]{BBOX};
  relation["type"="route"]["route"="bus"]["network"~"EMT",i]{BBOX};
  relation["type"="route"]["route"="bus"]["operator"~"EMT",i]{BBOX};
  relation["type"="route"]["route"="train"]["network"~"Cercan|Rodalia|Renfe",i]{BBOX};
);
out body;
way(r);
out geom{BBOX_LINEAS};
"""


def overpass(nombre, consulta, descargar):
    RAW.mkdir(parents=True, exist_ok=True)
    cache = RAW / f"{nombre}.json"
    if cache.exists() and not descargar:
        return json.loads(cache.read_text(encoding="utf-8"))
    for intento in range(6):
        url = SERVIDORES[intento % len(SERVIDORES)]
        try:
            print(f"Overpass ({nombre}) -> {url}")
            r = requests.post(url, data={"data": consulta}, timeout=300,
                              headers={"User-Agent": "explora-valencia/0.1 (datos abiertos)"})
            if r.status_code == 200:
                cache.write_text(r.text, encoding="utf-8")
                return r.json()
            print(f"  respuesta {r.status_code}")
        except requests.RequestException as e:
            print(f"  error: {e}")
        espera = 15 * (intento + 1)
        print(f"  reintento en {espera} s...")
        time.sleep(espera)
    raise SystemExit(f"No se pudo descargar {nombre} de Overpass")


def texto(t, *claves):
    return next((t[k] for k in claves if t.get(k)), "")


def direccion(t):
    calle = t.get("addr:street", "")
    num = t.get("addr:housenumber", "")
    return f"{calle} {num}".strip()


def incluye(t, clave, *trozos):
    v = t.get(clave, "").lower()
    return any(x in v for x in trozos)


# ---------- Puntos: reglas de clasificación ----------
RE_LUDO = re.compile(r"ludotec|juegos de mesa|jocs de taula|board ?game", re.I)
RE_TIENDA_JUEGOS = re.compile(r"wargam|warhammer|magic the|tcg|\brol\b|juegos|jocs|games", re.I)


def categoria_punto(t):
    a, s = t.get("amenity"), t.get("shop")
    nombre = t.get("name", "")
    if a == "toy_library" or (RE_LUDO.search(nombre) and not s):
        return "ludotecas"
    if s in ("games", "hobby", "model", "anime", "comic"):
        return "tiendas-juegos"
    if s and RE_TIENDA_JUEGOS.search(nombre) and s not in ("supermarket", "convenience", "bakery"):
        return "tiendas-juegos"
    rw = t.get("railway")
    if t.get("highway") == "bus_stop":
        # solo las paradas urbanas (EMT); las de autobuses interurbanos van a "interurbano"
        if incluye(t, "network", "emt") or incluye(t, "operator", "emt") or not (t.get("network") or t.get("operator")):
            return "emt-paradas"
        return None
    if rw in ("station", "halt", "tram_stop"):
        red = (t.get("network", "") + " " + t.get("operator", "")).lower()
        if "metrovalencia" in red or "fgv" in red or t.get("station") in ("subway", "light_rail") or rw == "tram_stop":
            return "metro-estaciones"
        if t.get("train") == "yes" or "renfe" in red or "adif" in red or "rodalia" in red or "cercan" in red:
            return "tren-estaciones"
        return None
    if a == "bicycle_rental":
        return "valenbisi" if incluye(t, "network", "valenbisi") or incluye(t, "operator", "valenbisi", "jcdecaux") or incluye(t, "name", "valenbisi") else None
    tabla = {
        "pharmacy": "farmacias", "hospital": "salud", "clinic": "salud",
        "atm": "bancos", "bank": "bancos", "post_office": "correos", "marketplace": "mercados",
        "library": "bibliotecas", "theatre": "escena", "cinema": "escena", "arts_centre": "escena",
        "community_centre": "centros-civicos",
    }
    if a in tabla:
        return tabla[a]
    if t.get("tourism") == "museum":
        return "museos"
    tabla_s = {
        "bakery": "hornos", "pastry": "hornos",
        "greengrocer": "fruterias", "butcher": "carnicerias", "deli": "carnicerias", "seafood": "pescaderias",
        "books": "librerias", "hardware": "ferreterias", "doityourself": "ferreterias",
    }
    return tabla_s.get(s)


NOMBRE_GENERICO = {
    "farmacias": "Farmacia", "gasolineras": "Gasolinera", "salud": "Centro de salud", "bancos": "Cajero / banco",
    "correos": "Oficina de Correos", "mercados": "Mercado", "bibliotecas": "Biblioteca", "escena": "Sala",
    "museos": "Museo", "hornos": "Horno", "fruterias": "Frutería", "carnicerias": "Carnicería", "pescaderias": "Pescadería",
    "librerias": "Librería", "ferreterias": "Ferretería", "comercio": "Comercio", "emt-paradas": "Parada de autobús",
    "metro-estaciones": "Estación", "tren-estaciones": "Estación de tren", "valenbisi": "Valenbisi",
    "centros-civicos": "Centro cívico", "ludotecas": "Ludoteca", "tiendas-juegos": "Tienda de juegos",
}

TIPO_TIENDA = {
    "greengrocer": "Frutería", "butcher": "Carnicería", "seafood": "Pescadería", "deli": "Charcutería",
    "convenience": "Tienda de barrio", "pastry": "Pastelería", "bakery": "Horno", "florist": "Floristería",
    "optician": "Óptica", "hospital": "Hospital", "clinic": "Centro de salud", "atm": "Cajero", "bank": "Banco",
    "theatre": "Teatro", "cinema": "Cine", "arts_centre": "Centro cultural",
    "games": "Juegos de mesa, cartas y rol", "hobby": "Modelismo y wargames", "model": "Modelismo y wargames",
    "anime": "Manga y anime", "comic": "Cómics", "collector": "Coleccionismo", "toy_library": "Ludoteca",
}


def detalle_punto(cat, t):
    partes = []
    tipo = TIPO_TIENDA.get(t.get("shop")) or TIPO_TIENDA.get(t.get("amenity"))
    if tipo and cat in ("carnicerias", "hornos", "salud", "bancos", "escena", "tiendas-juegos"):
        partes.append(tipo)
    if cat == "emt-paradas":
        if t.get("route_ref"):
            partes.append("Líneas " + t["route_ref"].replace(";", ", "))
        if t.get("ref"):
            partes.append(f"Parada {t['ref']}")
    elif cat == "valenbisi":
        if t.get("capacity"):
            partes.append(f"{t['capacity']} anclajes")
    elif cat == "gasolineras":
        if t.get("brand") and t.get("brand") != t.get("name"):
            partes.append(t["brand"])
    d = direccion(t)
    if d:
        partes.append(d)
    if t.get("opening_hours"):
        partes.append("Horario: " + t["opening_hours"])
    return " · ".join(partes)


def puntos(datos):
    cats = {}
    vistos = set()
    for el in datos["elements"]:
        t = el.get("tags", {})
        cat = categoria_punto(t)
        if not cat:
            continue
        if el["type"] == "node":
            lon, lat = el["lon"], el["lat"]
        elif "center" in el:
            lon, lat = el["center"]["lon"], el["center"]["lat"]
        else:
            continue
        nombre = texto(t, "name", "name:es", "name:ca", "brand", "operator") or NOMBRE_GENERICO[cat]
        if cat == "valenbisi" and not nombre.lower().startswith("valenbisi"):
            nombre = f"Valenbisi · {nombre}"
        clave = (cat, nombre, round(lon, 4), round(lat, 4))   # el mismo sitio como nodo y como edificio
        if clave in vistos:
            continue
        vistos.add(clave)
        cats.setdefault(cat, []).append({
            "c": [round(lon, 6), round(lat, 6)],
            "nombre": nombre,
            "detalle": detalle_punto(cat, t),
            "osm": f"{el['type']}/{el['id']}",
        })
    return cats


# ---------- Líneas ----------
def hex_rgb(h):
    h = (h or "").strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    try:
        return [int(h[i:i + 2], 16) for i in (0, 2, 4)] if len(h) == 6 else None
    except ValueError:
        return None


def tramos(rel, geom_way):
    """Une los ways de una relación en trazos continuos (listas de [lon, lat])."""
    trazos = []
    for m in rel.get("members", []):
        if m.get("type") != "way" or m.get("role") in ("platform", "stop", "platform_entry_only", "platform_exit_only"):
            continue
        g = m.get("geometry") or geom_way.get(m["ref"]) or []
        g = [(p["lon"], p["lat"]) for p in g if p]
        if len(g) < 2:
            continue
        if trazos:
            ult = trazos[-1]
            if ult[-1] == g[0]:
                ult.extend(g[1:]); continue
            if ult[-1] == g[-1]:
                ult.extend(g[-2::-1]); continue
            # el primer way puede venir al revés: se le da la vuelta si el segundo empalma con su inicio
            if len(trazos) == 1 and ult[0] in (g[0], g[-1]):
                ult.reverse()
                ult.extend(g[1:] if ult[-1] == g[0] else g[-2::-1]); continue
        trazos.append(list(g))
    salida = []
    for tr in trazos:
        ls = LineString(tr).simplify(0.00003)
        salida.append([[round(x, 5), round(y, 5)] for x, y in ls.coords])
    return salida


def categoria_linea(t):
    red = (t.get("network", "") + " " + t.get("operator", "")).lower()
    r = t.get("route")
    if r in ("subway", "light_rail", "tram") and ("metrovalencia" in red or "fgv" in red or "ferrocarrils" in red):
        return "metro-lineas"
    if r == "bus" and "emt" in red:
        return "emt-lineas"
    if r == "train" and ("cercan" in red or "rodalia" in red or "renfe" in red):
        return "tren-lineas"
    return None


def lineas(datos):
    cats = {}
    elegidas = {}
    geom_way = {e["id"]: e.get("geometry") for e in datos["elements"] if e["type"] == "way"}
    for rel in datos["elements"]:
        if rel["type"] != "relation":
            continue
        t = rel.get("tags", {})
        cat = categoria_linea(t)
        if not cat:
            continue
        ref = t.get("ref") or t.get("name", "")
        trazos = tramos(rel, geom_way)
        largo = sum(len(tr) for tr in trazos)
        # de cada línea se queda un solo sentido (el más completo)
        clave = (cat, ref)
        if clave in elegidas and elegidas[clave][0] >= largo:
            continue
        elegidas[clave] = (largo, rel, trazos)
    for (cat, ref), (_, rel, trazos) in sorted(elegidas.items(), key=lambda kv: (kv[0][0], orden_ref(kv[0][1]))):
        t = rel["tags"]
        nombre = f"Línea {ref}" if ref else t.get("name", "Línea")
        recorrido = " – ".join(x for x in (t.get("from"), t.get("to")) if x) or t.get("name", "")
        color = hex_rgb(t.get("colour"))
        for tr in trazos:
            el = {"c": tr, "nombre": nombre, "detalle": recorrido, "osm": f"relation/{rel['id']}"}
            if color and cat == "metro-lineas":
                el["color"] = color
            cats.setdefault(cat, []).append(el)
    return cats


def orden_ref(ref):
    num = "".join(ch for ch in ref if ch.isdigit())
    return (int(num) if num else 9999, ref)


def main():
    descargar = "--descargar" in sys.argv
    p = overpass("puntos", CONSULTA_PUNTOS, descargar)
    j = overpass("juegos", CONSULTA_JUEGOS, descargar)
    l = overpass("lineas", CONSULTA_LINEAS, descargar)
    # los dos conjuntos de puntos se juntan (un elemento puede venir en ambos: puntos() quita duplicados)
    vistos = {(e["type"], e["id"]) for e in p["elements"]}
    p["elements"] += [e for e in j["elements"] if (e["type"], e["id"]) not in vistos]
    cats = {**puntos(p), **lineas(l)}
    # Sitios añadidos a mano (lo que falta en OSM): datos/propios/<categoria>.json
    for f in sorted(PROPIOS.glob("*.json")):
        extra = json.loads(f.read_text(encoding="utf-8"))
        if extra:
            cats.setdefault(f.stem, []).extend(extra)
            print(f"  + {len(extra)} propios en {f.stem}")
    SALIDA.mkdir(parents=True, exist_ok=True)
    hoy = date.today().isoformat()
    indice = {"fecha": hoy, "fuente": "© colaboradores de OpenStreetMap (ODbL)", "categorias": {}}
    for cat, elementos in sorted(cats.items()):
        (SALIDA / f"{cat}.json").write_text(
            json.dumps({"id": cat, "fecha": hoy, "elementos": elementos}, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8")
        n = len({e["nombre"] for e in elementos}) if cat.endswith("-lineas") else len(elementos)
        indice["categorias"][cat] = n
        print(f"{cat:20s} {n:6d}")
    (SALIDA / "indice.json").write_text(json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
