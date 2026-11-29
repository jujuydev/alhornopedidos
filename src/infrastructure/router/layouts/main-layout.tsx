import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from '../../../ui/components/footer'
import { Navbar } from '../../../ui/components/navbar'

/**
 * Layout global del marketplace: navbar arriba, footer abajo y el contenido
 * (Outlet) en el medio.
 */
export function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-pizarra">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
