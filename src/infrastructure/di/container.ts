import { StaticMarketplaceRepository } from '../../adapters/static/static-marketplace.repository'
import { GetProduct } from '../../application/use-cases/get-product.use-case'
import { ListProducts } from '../../application/use-cases/list-products.use-case'
import { ListSellers } from '../../application/use-cases/list-sellers.use-case'

const marketplaceRepository = new StaticMarketplaceRepository()

export const container = {
  listProducts: new ListProducts(marketplaceRepository),
  listSellers: new ListSellers(marketplaceRepository),
  getProduct: new GetProduct(marketplaceRepository),
}

export type Container = typeof container
