import { useSyncExternalStore } from 'react'
import {
  addCartItem,
  clearCart,
  getCartSnapshot,
  removeCartItem,
  subscribeCart,
} from '../../infrastructure/cart/cart-store'

export function useCart() {
  const items = useSyncExternalStore(subscribeCart, getCartSnapshot)

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce(
    (sum, item) => sum + Number(item.salePrice) * item.quantity,
    0,
  )

  return {
    items,
    count,
    total,
    addItem: addCartItem,
    removeItem: removeCartItem,
    clear: clearCart,
  }
}
