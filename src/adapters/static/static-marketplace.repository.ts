import type { Product } from '../../domain/entities/product'
import type { ProductDetail } from '../../domain/entities/product-detail'
import type { Seller } from '../../domain/entities/seller'
import type {
  ListProductsParams,
  MarketplaceRepository,
} from '../../domain/ports/marketplace.repository'
import type { Page } from '../../domain/value-objects/pagination'
import {
  MarketplaceMapper,
  type MarketplaceProductApi,
  type SellerApi,
} from '../mappers/marketplace.mapper'

/**
 * Línea de catálogo estático: el shape snake_case que devuelve el BFF más el
 * flag ``is_own`` (atributo de producto que el listado plano del BFF no trae).
 */
interface StaticProductLine extends MarketplaceProductApi {
  is_own: boolean
}

/** Documento estático ``data/catalog.json`` servido por el host (GitHub Pages). */
interface CatalogData {
  sellers: SellerApi[]
  products: {
    items: StaticProductLine[]
    page: number
    page_size: number
    total: number
  }
}

/** Ruta del catálogo estático, resuelta contra la base pública del sitio. */
const CATALOG_URL = `${import.meta.env.BASE_URL}data/catalog.json`

async function loadCatalog(): Promise<CatalogData> {
  const response = await fetch(CATALOG_URL, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error(`Catalog request failed with status ${response.status}`)
  }
  return (await response.json()) as CatalogData
}

/**
 * Adaptador de solo lectura que sirve el marketplace desde un JSON estático
 * versionado en el repo. No expone ninguna URL ni lógica de la API.
 *
 * El detalle de producto se deriva de las líneas planas del listado para tener
 * una única fuente de verdad de precios y textos.
 */
export class StaticMarketplaceRepository implements MarketplaceRepository {
  async listSellers(): Promise<Seller[]> {
    const data = await loadCatalog()
    return data.sellers.map(MarketplaceMapper.toSeller)
  }

  async listProducts(params: ListProductsParams = {}): Promise<Page<Product>> {
    const data = await loadCatalog()
    const page = params.page ?? 1
    const pageSize = params.pageSize ?? 20
    const seller = params.seller

    let items = data.products.items
    if (seller) {
      items = items.filter((item) => item.seller_id === seller)
    }

    const start = (page - 1) * pageSize
    return {
      items: items.slice(start, start + pageSize).map(MarketplaceMapper.toProduct),
      page,
      pageSize,
      total: items.length,
    }
  }

  async getProduct(id: string): Promise<ProductDetail> {
    const data = await loadCatalog()
    const lines = data.products.items.filter((item) => item.product_id === id)
    if (lines.length === 0) {
      throw new Error('Product not found')
    }

    const first = lines[0]
    return {
      productId: first.product_id,
      name: first.name,
      description: first.description,
      baseUomCode: first.base_uom_code,
      categoryId: first.category_id,
      categoryName: first.category_name,
      isOwn: first.is_own,
      offers: lines.map((line) => ({
        companyId: line.seller_id,
        sellerName: line.seller_name,
        variantId: line.variant_id,
        variantName: line.variant_name,
        salePrice: line.sale_price,
        saleCurrency: line.sale_currency,
        listPrice: line.list_price,
        isPromo: line.is_promo,
      })),
    }
  }
}
