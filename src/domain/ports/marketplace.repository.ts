import type { Product } from '../entities/product'
import type { ProductDetail } from '../entities/product-detail'
import type { Seller } from '../entities/seller'
import type { Page } from '../value-objects/pagination'

export type ListProductsParams = {
  page?: number
  pageSize?: number
  seller?: string
}

/** Puerto de lectura del marketplace a través del BFF. */
export interface MarketplaceRepository {
  listSellers(): Promise<Seller[]>
  listProducts(params?: ListProductsParams): Promise<Page<Product>>
  getProduct(id: string): Promise<ProductDetail>
}
