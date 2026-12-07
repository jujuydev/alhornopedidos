import { Link, useParams } from 'react-router'
import { useCart } from '../hooks/use-cart'
import { formatPrice } from '../../shared/utils/format'
import { Container } from '../components/container'
import { DiagonalBars } from '../components/diagonal-bars'
import { ErrorBanner } from '../components/error-banner'
import { LoadingSkeleton } from '../components/loading-skeleton'
import { useProduct } from '../hooks/use-product'

export function ProductPage() {
  const { productId = '' } = useParams()
  const { product, loading, error, reload } = useProduct(productId)
  const { addItem } = useCart()

  return (
    <Container as="section" className="py-12">
      <Link to="/" className="font-mono text-sm text-texto-secundario transition-colors hover:text-acento">
        {'<// VOLVER AL CATÁLOGO'}
      </Link>

      {loading && (
        <div className="mt-6">
          <LoadingSkeleton />
        </div>
      )}
      {error && (
        <div className="mt-6">
          <ErrorBanner message={error} onRetry={() => void reload()} />
        </div>
      )}

      {!loading && !error && product && (
        <>
          <div className="mt-6 flex items-center gap-3">
            <DiagonalBars className="h-5 w-14" />
            <h1 className="font-display text-4xl uppercase leading-none tracking-normal text-texto-primario md:text-5xl">
              {product.name}
            </h1>
          </div>
          {product.categoryName && (
            <p className="mt-3 font-mono text-sm uppercase text-texto-secundario">// {product.categoryName}</p>
          )}
          {product.description && (
            <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-texto-secundario">
              {product.description}
            </p>
          )}

          <div className="mt-10 flex items-center gap-3">
            <DiagonalBars className="h-4 w-10" />
            <h2 className="font-display text-2xl uppercase leading-none tracking-normal text-texto-primario">
              // COMERCIOS
            </h2>
          </div>

          {product.offers.length === 0 ? (
            <p className="mt-4 font-mono text-sm text-texto-secundario">{'> Sin ofertas disponibles.'}</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {product.offers.map((offer) => (
                <li
                  key={offer.companyId}
                  className="flex items-center justify-between gap-4 border border-elevado bg-superficie px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm font-bold text-texto-primario">
                      {offer.sellerName ?? 'Comercio'}
                    </p>
                    {offer.variantName && (
                      <p className="mt-0.5 truncate font-mono text-xs text-texto-secundario">
                        {offer.variantName}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    {offer.salePrice && (
                      <>
                        <div className="flex flex-col items-end">
                          {offer.isPromo && offer.listPrice && (
                            <span className="font-mono text-sm text-texto-secundario line-through">
                              {formatPrice(offer.listPrice)}
                            </span>
                          )}
                          <div className="flex items-center gap-2">
                            {offer.isPromo && (
                              <span className="bg-acento px-1.5 py-0.5 font-display text-xs font-bold uppercase text-sobre-acento">
                                SUPER PROMO
                              </span>
                            )}
                            <span className="font-mono text-lg font-bold text-texto-primario">
                              {formatPrice(offer.salePrice)}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              productId: product.productId,
                              variantId: offer.variantId,
                              name: product.name,
                              sellerId: offer.companyId,
                              sellerName: offer.sellerName,
                              salePrice: offer.salePrice ?? '',
                              saleCurrency: offer.saleCurrency ?? 'ARS',
                            })
                          }
                          className="font-mono text-sm font-bold uppercase text-acento transition-colors hover:text-acento-hover"
                        >
                          + AGREGAR
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Container>
  )
}
