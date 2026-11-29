# Al Horno con el Sistema — Marketplace estático (GitHub Pages)

Réplica estática del marketplace público para publicar en **GitHub Pages**. No
consume ninguna API: los datos del catálogo viven en un JSON versionado y las
imágenes en una carpeta de assets. Sin URLs de backend, sin lógica sensible.

## Cómo funciona

- El catálogo se carga desde `public/data/catalog.json` (un único archivo con
  vendedores y productos, precios y textos incluidos).
- El frontend conserva la **arquitectura hexagonal** del proyecto:
  - `domain/` — entidades y puertos (sin dependencias de React ni de red).
  - `application/` — casos de uso (solo lectura).
  - `adapters/static/` — adaptador que lee el JSON estático y lo mapea al dominio.
  - `infrastructure/` — DI, router y configuración estática del sitio.
  - `ui/` — componentes y páginas.
- El adaptador anterior (`adapters/http/`) fue eliminado: era el que hablaba con
  el BFF. No queda ninguna URL de la API.

## Estructura de datos y assets

```text
public/
├── data/
│   └── catalog.json        # datos de actualización frecuente (precios, textos)
├── assets/
│   └── ...                 # imágenes del front (ver assets/README.md)
├── logo.png / logo.jpg
└── favicon.svg
```

El JSON y la carpeta `assets/` respetan la separación hexagonal: son **fuentes de
datos externas** que solo el adaptador de `adapters/static/` consume; `domain/` y
`application/` no saben de archivos ni de rutas.

## Actualizar precios o textos

1. Editá `public/data/catalog.json`.
2. Cada línea del array `products.items` es una variante vendible con su `sale_price`,
   `list_price` (si hay promo), `name`, `description`, `section_name`, etc.
   - `sale_price` es el precio efectivo (string con 4 decimales, ej. `"7000.0000"`).
   - `list_price` es el precio tachado cuando `is_promo` es `true`.
3. Hacé commit y push a `main`. El workflow reconstruye y publica solo.

No hace falta tocar código para cambiar precios o textos.

## IDs del catálogo

Los IDs internos del sistema de origen fueron reemplazados por slugs locales
legibles (`prod-pan-dulce`, `var-pastafrola-chica-12`, etc.) para no exponer los
identificadores reales. Si regenerás el catálogo desde el sistema paralelo, volvé
a aplicar la convención documentada en [`docs/REPLICA.md`](docs/REPLICA.md).

## Agregar una imagen

1. Guardá la foto en `public/assets/products/` (ej. `pan-dulce-chico.jpg`).
2. En `catalog.json`, poné el campo `image` de esa línea:
   ```json
   "image": "assets/products/pan-dulce-chico.jpg"
   ```
3. Si queda en `null`, se muestra el placeholder con el `sku`.

Más detalle en [`public/assets/README.md`](public/assets/README.md).

## Configurar GitHub Pages (pasos manuales, una sola vez)

1. Subí el repo a GitHub (ver abajo).
2. En el repo: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Ya está: cada push a `main` ejecuta `.github/workflows/deploy.yml`, que hace
   `npm ci`, `npm run build` y publica `dist/`.
4. La URL quedará en `https://<usuario>.github.io/alhornoconelsistema/`.

> Si algún día usás un dominio propio en la raíz, cambiá `base` en `vite.config.ts`
> de `'/alhornoconelsistema/'` a `'/'`.

## Subir (push) la réplica

```bash
cd /home/emi/Documentos/alhornoconelsistema-git/alhornoconelsistema
git add -A
git commit -m "feat: réplica estática del marketplace para GitHub Pages"
git push -u origin main
```

## Desarrollo local

```bash
npm install          # primera vez
npm run dev          # servidor de desarrollo
npm run build        # build de producción (también genera 404.html)
npm run lint
```

El build usa `base: '/alhornoconelsistema/'`, así que en local el preview se
sirve bajo esa ruta (`npm run preview` → `http://localhost:4173/alhornoconelsistema/`).

## Contacto de pedido

El checkout usa los canales públicos definidos en
`src/infrastructure/config/site-config.ts` (WhatsApp y Telegram). Son datos de
contacto del negocio, no secretos.
