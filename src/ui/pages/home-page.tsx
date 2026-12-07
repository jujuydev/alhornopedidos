import type { Product } from '../../domain/entities/product'
import { Container } from '../components/container'
import { DiagonalBars } from '../components/diagonal-bars'
import { EmptyState } from '../components/empty-state'
import { ErrorBanner } from '../components/error-banner'
import { Hero } from '../components/hero'
import { LoadingSkeleton } from '../components/loading-skeleton'
import { ProductCard } from '../components/product-card'
import { useMarketplace } from '../hooks/use-marketplace'

function orderKey(position: number | null): number {
  return position === null ? Number.MAX_SAFE_INTEGER : position
}

/** Agrupa por sección de góndola y ordena secciones y productos según la config. */
function groupBySection(products: Product[]): Array<[string, Product[]]> {
  const groups = new Map<string, Product[]>()
  for (const product of products) {
    const key = product.sectionName
    const items = groups.get(key)
    if (items) {
      items.push(product)
    } else {
      groups.set(key, [product])
    }
  }
  for (const items of groups.values()) {
    items.sort(
      (a, b) => orderKey(a.sectionProductPosition) - orderKey(b.sectionProductPosition),
    )
  }
  return [...groups.entries()].sort(
    (a, b) => orderKey(a[1][0].sectionPosition) - orderKey(b[1][0].sectionPosition),
  )
}

export function HomePage() {
  const { products, loading, error, reload } = useMarketplace()
  const groups = groupBySection(products)

  return (
    <>
      <Hero />

      <Container as="section" id="catalogo" className="py-12">
        {loading && <LoadingSkeleton />}
        {error && <ErrorBanner message={error} onRetry={() => void reload()} />}
        {!loading && !error && products.length === 0 && (
          <EmptyState
            title="> TODAVÍA NO HAY PRODUCTOS A LA VENTA"
            description="Cuando un comercio habilite productos, van a aparecer acá."
          />
        )}

        {!loading &&
          !error &&
          groups.map(([section, items]) => (
            <section key={section} className="mt-10">
              <div className="flex items-center gap-3">
                <DiagonalBars className="h-4 w-10" />
                <h3 className="font-display text-2xl uppercase leading-none tracking-normal text-texto-primario">
                  // {section}
                </h3>
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <ProductCard
                    key={`${product.variantId}-${product.sellerId}`}
                    product={product}
                  />
                ))}
              </div>
            </section>
          ))}
      </Container>
    </>
  )
}
