import type { ProductDetail } from '../../domain/entities/product-detail'
import type { MarketplaceRepository } from '../../domain/ports/marketplace.repository'

export class GetProduct {
  constructor(private readonly marketplace: MarketplaceRepository) {}

  async execute(id: string): Promise<ProductDetail> {
    return this.marketplace.getProduct(id)
  }
}
