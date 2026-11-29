# Assets (imágenes del front)

Guardá acá las imágenes que usa el front estático. Se copian tal cual al build y
se sirven en `<base>/assets/...`.

## Convención de rutas

- Productos: `assets/products/<slug>.jpg` (o `.png` / `.webp`).
- El `slug` puede ser el `sku` o un nombre corto, ej. `pan-dulce-chico.jpg`.
- Evitá espacios y mayúsculas en los nombres de archivo.

## Cómo enlazar una imagen a un producto

En `public/data/catalog.json`, cada línea del catálogo tiene el campo `image`.
Escribí la ruta **relativa a `public/`** (sin `/` inicial):

```json
{
  "image": "assets/products/pan-dulce-chico.jpg"
}
```

Cuando `image` es `null`, la tarjeta muestra el placeholder con el `sku`.
El front antepone la base pública automáticamente (`import.meta.env.BASE_URL`),
así que no hace falta escribir el subpath del sitio.

## Archivos de marca

`logo.png`, `logo.jpg` y `favicon.svg` viven en `public/` (raíz) y son la identidad
del sitio, no del catálogo. No los muevas a esta carpeta.
