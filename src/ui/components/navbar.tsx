import { Link } from 'react-router'
import { useCart } from '../hooks/use-cart'
import { Container } from './container'

const LINKS = [
  { to: '/', label: '// INICIO' },
  { to: '/#catalogo', label: '// CATÁLOGO' },
]

/**
 * Barra de navegación: logo circular a la izquierda, enlaces mono con prefijo
 * `//` al centro y carrito estilo terminal a la derecha.
 */
export function Navbar() {
  const { count } = useCart()

  return (
    <header className="sticky top-0 z-10 border-b border-concreto bg-pizarra">
      <Container as="nav" className="flex items-center justify-between gap-6 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1">
            <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt="Al Horno con el Sistema" className="h-full w-full object-contain" />
          </span>
          <span className="font-display text-base uppercase leading-[0.9] tracking-normal">
            Al Horno
            <span className="block text-xs text-ceniza">Con el Sistema</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 font-mono text-sm uppercase tracking-wide md:flex">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="text-tiza transition-colors hover:text-revolucion">
              {link.label}
            </Link>
          ))}
          <Link to="/como-pedir" className="text-tiza transition-colors hover:text-revolucion">
            {'// CÓMO PEDIR'}
          </Link>
        </div>

        <Link
          to="/carrito"
          className={`border px-3 py-2 font-mono text-sm transition-colors ${
            count > 0
              ? 'border-revolucion text-revolucion'
              : 'border-concreto text-tiza hover:border-revolucion hover:text-revolucion'
          }`}
          aria-label={`Carrito de compras, ${count} ítems`}
        >
          [ CARRITO ({count}) ]
        </Link>
      </Container>
    </header>
  )
}
