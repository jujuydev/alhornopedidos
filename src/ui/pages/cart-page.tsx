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
        <p className="font-mono text-2xl font-bold text-revolucion">ERROR 404</p>
        <p className="mt-2 font-mono text-sm text-ceniza">
          Tu pedido está vacío. Agregá algo antes de que sea tarde.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block font-mono text-sm font-bold uppercase text-revolucion transition-colors hover:text-brasa"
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
        <h1 className="font-display text-3xl uppercase leading-none tracking-normal text-tiza">
          // CARRITO
        </h1>
      </div>

      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li
            key={cartItemKey(item)}
            className="flex items-center justify-between gap-4 border border-concreto bg-carbon px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-bold text-tiza">{item.name}</p>
              {item.sellerName && (
                <p className="font-mono text-xs text-ceniza">// {item.sellerName}</p>
              )}
              <p className="mt-1 font-mono text-xs text-ceniza">x{item.quantity}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span className="font-mono text-lg font-bold text-tiza">
                {formatPrice(Number(item.salePrice) * item.quantity)}
              </span>
              <button
                type="button"
                onClick={() => removeItem(cartItemKey(item))}
                className="font-mono text-sm text-ceniza transition-colors hover:text-revolucion"
              >
                [ QUITAR ]
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-concreto pt-4">
        <span className="font-mono text-sm uppercase text-ceniza">TOTAL ({count} ítems)</span>
        <span className="font-mono text-2xl font-bold text-tiza">{formatPrice(total)}</span>
      </div>

      <button
        type="button"
        onClick={clear}
        className="mt-4 font-mono text-xs text-ceniza transition-colors hover:text-revolucion"
      >
        [ VACIAR CARRITO ]
      </button>

      <CheckoutForm items={items} total={total} />
    </Container>
  )
}
