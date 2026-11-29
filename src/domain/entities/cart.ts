/** Una línea del carrito: producto + variante + comercio vendedor + precio. */
export interface CartItem {
  productId: string
  variantId: string
  name: string
  sellerId: string
  sellerName: string | null
  salePrice: string
  saleCurrency: string
  quantity: number
}

/** Clave estable de una línea del carrito (variante + vendedor). */
export function cartItemKey(item: Pick<CartItem, 'variantId' | 'sellerId'>): string {
  return `${item.variantId}:${item.sellerId}`
}
