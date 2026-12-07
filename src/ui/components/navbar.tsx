import { Link } from 'react-router'
import { useCart } from '../hooks/use-cart'
import { useTheme } from '../hooks/use-theme'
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
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-10 border-b border-elevado bg-fondo">
      <Container as="nav" className="flex items-center justify-between gap-6 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Al Horno con el Sistema" className="h-full w-full object-contain" />
          </span>
          <span className="font-display text-base uppercase leading-[0.9] tracking-normal">
            Al Horno
            <span className="block text-xs text-texto-secundario">Con el Sistema</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 font-mono text-sm uppercase tracking-wide md:flex">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="text-texto-primario transition-colors hover:text-acento">
              {link.label}
            </Link>
          ))}
          <Link to="/como-pedir" className="text-texto-primario transition-colors hover:text-acento">
            {'// CÓMO PEDIR'}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="border border-elevado px-3 py-2 font-mono text-sm leading-none text-texto-primario transition-colors hover:border-acento hover:text-acento"
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <Link
            to="/carrito"
            className={`border px-3 py-2 font-mono text-sm transition-colors ${
              count > 0
                ? 'border-acento text-acento'
                : 'border-elevado text-texto-primario hover:border-acento hover:text-acento'
            }`}
            aria-label={`Carrito de compras, ${count} ítems`}
          >
            [ CARRITO ({count}) ]
          </Link>
        </div>
      </Container>
    </header>
  )
}
