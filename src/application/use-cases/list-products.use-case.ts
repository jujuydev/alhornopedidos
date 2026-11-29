import type { Product } from '../../domain/entities/product'
import type { MarketplaceRepository } from '../../domain/ports/marketplace.repository'
import type { Page } from '../../domain/value-objects/pagination'
import type { ListProductsQuery } from '../dto/marketplace.dto'

export class ListProducts {
  constructor(private readonly marketplace: MarketplaceRepository) {}

  async execute(query: ListProductsQuery = {}): Promise<Page<Product>> {
    return this.marketplace.listProducts(query)
  }
}
