/** Una oferta de venta de un producto, enriquecida por el BFF con el vendedor. */
export interface SellerOffer {
  companyId: string
  sellerName: string | null
  variantId: string
  variantName: string | null
  salePrice: string | null
  saleCurrency: string | null
  /** Precio de catálogo (sin promo) cuando hay una promo vigente; null si no la hay. */
  listPrice: string | null
  /** True cuando hay una promo vigente y salePrice es el precio efectivo de promo. */
  isPromo: boolean
}

/** Detalle de un producto con sus ofertas de venta de comercios habilitados. */
export interface ProductDetail {
  productId: string
  name: string
  description: string | null
  baseUomCode: string
  categoryId: string | null
  categoryName: string | null
  isOwn: boolean
  offers: SellerOffer[]
}
