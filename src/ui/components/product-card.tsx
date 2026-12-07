import { Link } from 'react-router'
import type { Product } from '../../domain/entities/product'
import { useCart } from '../hooks/use-cart'
import { formatPrice } from '../../shared/utils/format'
import { ChamferFrame } from './chamfer-frame'

/**
 * Tarjeta de producto: contenedor carbón con borde fino y esquinas cortadas;
 * hover → borde rojo. Imagen y título enlazan al detalle; el pie lleva el precio
 * y `+ AGREGAR`.
 */
export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <ChamferFrame
      borderClass="bg-elevado hover:bg-acento"
      className="group transition-colors duration-150"
    >
      <article className="flex h-full flex-col">
        <Link
          to={`/products/${product.productId}`}
          className="relative block aspect-[4/3] overflow-hidden bg-elevado bg-noise"
          aria-label={product.name}
        >
          {/* SKU oculto por pedido del cliente.
          <span className="absolute left-0 top-0 z-10 bg-acento px-2 py-1 font-mono text-xs font-bold uppercase text-sobre-acento">
            {product.sku}
          </span>
          */}
          {product.image ? (
            <img
              src={`${import.meta.env.BASE_URL}${product.image}`}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              {/* Placeholder de imagen hasta tener el set fotográfico. */}
              {/* SKU oculto por pedido del cliente.
              <span className="font-display text-3xl uppercase text-texto-primario/15">{product.sku}</span>
              */}
            </div>
          )}
        </Link>

        <div className="flex flex-1 flex-col p-4">
          <Link to={`/products/${product.productId}`} className="transition-colors hover:text-acento">
            <h3 className="font-display text-lg uppercase leading-[1.05] tracking-normal text-texto-primario">
              {product.name}
            </h3>
          </Link>
          {product.variantName && (
            <p className="mt-1 font-mono text-xs uppercase text-texto-secundario">
              // {product.variantName}
            </p>
          )}
          <p className="mt-2 flex-1 font-mono text-sm leading-relaxed text-texto-secundario">
            {product.description}
          </p>

          <div className="mt-4 border-t border-dashed border-elevado pt-3">
            {product.isPromo && (
              <span className="mb-2 inline-block bg-acento px-2 py-1 font-display text-xs font-bold uppercase text-sobre-acento">
                SUPER PROMO
              </span>
            )}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                {product.isPromo && product.listPrice && (
                  <span className="font-mono text-sm text-texto-secundario line-through">
                    {formatPrice(product.listPrice)}
                  </span>
                )}
                <span className="font-mono text-lg font-bold text-texto-primario">
                  {formatPrice(product.salePrice)}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    productId: product.productId,
                    variantId: product.variantId,
                    name: product.name,
                    sellerId: product.sellerId,
                    sellerName: product.sellerName,
                    salePrice: product.salePrice,
                    saleCurrency: product.saleCurrency,
                  })
                }
                className="font-mono text-sm font-bold uppercase text-acento transition-colors hover:text-acento-hover"
              >
                + AGREGAR
              </button>
            </div>
          </div>
        </div>
      </article>
    </ChamferFrame>
  )
}
