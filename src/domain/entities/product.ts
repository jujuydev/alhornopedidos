/** Producto a la venta en el marketplace (línea vendible, solo lectura). */
export interface Product {
  productId: string
  name: string
  description: string | null
  baseUomCode: string
  categoryId: string | null
  /** Nombre de categoría resuelto por el BFF (o null si el producto no tiene). */
  categoryName: string | null
  /** Sección de góndola resuelta por el BFF ("Sin góndola" si no está en ninguna). */
  sectionName: string
  /** Orden de la sección dentro de la góndola (null = sin góndola, va al final). */
  sectionPosition: number | null
  /** Orden del producto dentro de su sección (null = sin góndola). */
  sectionProductPosition: number | null
  variantId: string
  sku: string
  /** Imagen del producto en ``assets/`` (relativa a ``public/``), o null sin foto. */
  image: string | null
  /** Variedad / presentación (nombre de la variante, ej. "Docena"). */
  variantName: string | null
  /** Comercio vendedor (referencia opaca resuelta por el BFF). */
  sellerId: string
  sellerName: string | null
  /** Precio de venta vigente, JSON string con cuatro decimales (ej. "12.5000"). */
  salePrice: string
  saleCurrency: string
  /** Precio de catálogo (sin promo) cuando hay una promo vigente; null si no la hay. */
  listPrice: string | null
  /** True cuando hay una promo vigente y salePrice es el precio efectivo de promo. */
  isPromo: boolean
}

