# Sitios propios

Lo que no está en OpenStreetMap se puede añadir aquí, un archivo por categoría (`<id de categoría>.json`,
los id están en `src/explora.js`). Cada sitio:

```json
[
  { "nombre": "Ludoteca Ejemplo", "detalle": "Ludoteca · Carrer d'Exemple 1 · Horario: L-V 17-21",
    "c": [-0.3763, 39.4699], "enlace": "https://…" }
]
```

`c` es [longitud, latitud] (en OpenStreetMap o Google Maps, clic derecho en el sitio y copiar las
coordenadas; ojo, Google las da al revés: latitud, longitud). Después: `npm run datos`.

Mejor aún, si el sitio es permanente, añádelo a OpenStreetMap: así lo tiene todo el mundo.
