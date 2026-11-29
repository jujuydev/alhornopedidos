import { cartItemKey, type CartItem } from '../../domain/entities/cart'

/** Datos necesarios para agregar una línea al carrito. */
export type AddToCart = Omit<CartItem, 'quantity'>

type Listener = () => void

let items: CartItem[] = []
const listeners = new Set<Listener>()

function emit(): void {
  for (const listener of listeners) {
    listener()
  }
}

export function subscribeCart(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getCartSnapshot(): CartItem[] {
  return items
}

export function addCartItem(item: AddToCart): void {
  const key = cartItemKey(item)
  const existing = items.find((line) => cartItemKey(line) === key)
  items = existing
    ? items.map((line) =>
        cartItemKey(line) === key ? { ...line, quantity: line.quantity + 1 } : line,
      )
    : [...items, { ...item, quantity: 1 }]
  emit()
}

export function removeCartItem(key: string): void {
  items = items.filter((line) => cartItemKey(line) !== key)
  emit()
}

export function clearCart(): void {
  items = []
  emit()
}
