import { Link } from 'react-router'
import { cartItemKey } from '../../domain/entities/cart'
import { useCart } from '../hooks/use-cart'
import { formatPrice } from '../../shared/utils/format'
import { Container } from '../components/container'
import { DiagonalBars } from '../components/diagonal-bars'
import { CheckoutForm } from '../components/checkout-form'

export function CartPage() {
  const { items, count, total, removeItem, clear } = useCart()

  if (items.length === 0) {
    return (
      <Container as="section" className="py-16">
        <p className="font-mono text-2xl font-bold text-acento">ERROR 404</p>
        <p className="mt-2 font-mono text-sm text-texto-secundario">
          Tu pedido está vacío. Agregá algo antes de que sea tarde.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block font-mono text-sm font-bold uppercase text-acento transition-colors hover:text-acento-hover"
        >
          {'> EXPLORAR CATÁLOGO_'}
        </Link>
      </Container>
    )
  }

  return (
    <Container as="section" className="py-12">
      <div className="flex items-center gap-3">
        <DiagonalBars className="h-5 w-14" />
        <h1 className="font-display text-3xl uppercase leading-none tracking-normal text-texto-primario">
          // CARRITO
        </h1>
      </div>

      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li
            key={cartItemKey(item)}
            className="flex items-center justify-between gap-4 border border-elevado bg-superficie px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-bold text-texto-primario">{item.name}</p>
              {item.sellerName && (
                <p className="font-mono text-xs text-texto-secundario">// {item.sellerName}</p>
              )}
              <p className="mt-1 font-mono text-xs text-texto-secundario">x{item.quantity}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span className="font-mono text-lg font-bold text-texto-primario">
                {formatPrice(Number(item.salePrice) * item.quantity)}
              </span>
              <button
                type="button"
                onClick={() => removeItem(cartItemKey(item))}
                className="font-mono text-sm text-texto-secundario transition-colors hover:text-acento"
              >
                [ QUITAR ]
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-elevado pt-4">
        <span className="font-mono text-sm uppercase text-texto-secundario">TOTAL ({count} ítems)</span>
        <span className="font-mono text-2xl font-bold text-texto-primario">{formatPrice(total)}</span>
      </div>

      <button
        type="button"
        onClick={clear}
        className="mt-4 font-mono text-xs text-texto-secundario transition-colors hover:text-acento"
      >
        [ VACIAR CARRITO ]
      </button>

      <CheckoutForm items={items} total={total} />
    </Container>
  )
}
