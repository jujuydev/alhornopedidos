import type { Seller } from '../../domain/entities/seller'
import type { MarketplaceRepository } from '../../domain/ports/marketplace.repository'

export class ListSellers {
  constructor(private readonly marketplace: MarketplaceRepository) {}

  async execute(): Promise<Seller[]> {
    return this.marketplace.listSellers()
  }
}
