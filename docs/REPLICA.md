# Réplica: neutralización de IDs internos

Este sitio es una **réplica estática** de un sistema paralelo que aún no es
público. Para no exponer los identificadores internos de ese sistema, los IDs
del catálogo (`public/data/catalog.json`) se reemplazan por **slugs locales y
legibles**. Este documento define la convención para reaplicarla en cada réplica
futura.

## Convención de slugs

| Campo | Formato | Ejemplo |
| --- | --- | --- |
| `sellers[].id` | `seller-<nombre-slug>` | `seller-al-horno-con-el-sistema` |
| `products.items[].category_id` | `cat-<categoria-slug>` | `cat-panificados-y-galletas` |
| `products.items[].product_id` | `prod-<producto-slug>` | `prod-pan-dulce` |
| `products.items[].variant_id` | `var-<producto-slug>-<variante-slug>` | `var-pan-dulce-chico-250` |

Reglas del slug: minúsculas, sin tildes, espacios → guiones, solo `a-z0-9-`.

Reglas de agrupado (importante para que el front funcione igual):

- **`product_id`** se repite en todas las variantes del mismo producto (las agrupa
  en la página de detalle).
- **`variant_id`** debe ser único por variante; es la clave del carrito
  (`variantId:sellerId`).
- **`seller_id`** se repite en todas las líneas del mismo vendedor.
- **`category_id`** puede ser `null` cuando el producto no tiene categoría.

## Regenerar en futuras réplicas

Cuando vuelvas a generar `catalog.json` desde el sistema paralelo, los IDs
volverán a ser UUIDs internos. Reaplicá esta convención **antes de publicar**:

1. Reemplazá cada `id`, `product_id`, `variant_id`, `category_id` y `seller_id`
   por su slug equivalente según la tabla de arriba.
2. Respetá el agrupado: variantes del mismo producto comparten `product_id`.
3. `legal_name` va **siempre `null`** en sitios públicos (no se expone razón social).
4. El campo `sku` conserva un sufijo hash del sistema de origen (`-5cktvw`). No es
   un ID interno; puede quedar así o limpiarse si se quiere, sin afectar el front.

## Mapeo origen → réplica (esta versión)

Registro de los IDs reemplazados, para trazabilidad.

### Vendedor

| Origen | Réplica |
| --- | --- |
| `01a1c8b9-2266-7417-b372-65d84ef401d9` | `seller-al-horno-con-el-sistema` |

### Categoría

| Origen | Réplica |
| --- | --- |
| `01a2070d-b888-7c32-83d0-3b07f3fe76c7` | `cat-panificados-y-galletas` |

### Productos

| Origen | Réplica |
| --- | --- |
| `01a222c9-cfb8-76a6-8c77-45b5462c32f7` | `prod-pan-dulce` |
| `01a21ab6-aed5-7215-9c86-5e93c6dd4515` | `prod-pastafrola` |
| `01a20983-0a71-7225-a6e8-3354a57ca6d5` | `prod-galletas-cookie-ny` |

### Variantes

| Origen | Réplica |
| --- | --- |
| `01a222cb-665c-70d3-a0f5-9f604968ea0d` | `var-pan-dulce-chico-250` |
| `01a222cb-1b14-725a-9291-553cce30fd9f` | `var-pan-dulce-grande-1000` |
| `01a222ca-8e96-7a9d-a581-e5cacfca4fbf` | `var-pan-dulce-mediano-500` |
| `01a21ab8-1220-78c9-8ce8-a40b71d674ca` | `var-pastafrola-chica-12` |
| `01a21ab7-7243-7dab-9df6-9d7a466e5133` | `var-pastafrola-grande-27` |
| `01a21ab7-dd0a-70ff-986f-27178db29f13` | `var-pastafrola-mediana-23` |
| `01a21ab8-44e9-79af-9590-579a4fd98d23` | `var-pastafrola-mini-8` |
| `01a20985-29ec-766a-aea2-4d2019c544a0` | `var-galletas-cookie-ny-grande-110` |

## Canales de contacto (públicos a propósito)

El checkout usa el número de WhatsApp (`src/infrastructure/config/site-config.ts`,
`WHATSAPP_NUMBER`) y el usuario de Telegram (`TELEGRAM_HANDLE`). Son los canales
de pedido del negocio y **deben permanecer** en el sitio; no son secretos.
