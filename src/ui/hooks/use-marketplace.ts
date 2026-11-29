import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../../domain/entities/product'
import type { Seller } from '../../domain/entities/seller'
import { container } from '../../infrastructure/di/container'
import { toErrorMessage } from '../../shared/utils/error-message'

interface MarketplaceState {
  products: Product[]
  sellers: Seller[]
  total: number
  loading: boolean
  error: string | null
}

const INITIAL: MarketplaceState = {
  products: [],
  sellers: [],
  total: 0,
  loading: true,
  error: null,
}

export function useMarketplace() {
  const [state, setState] = useState<MarketplaceState>(INITIAL)

  const load = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    try {
      const [sellers, productsPage] = await Promise.all([
        container.listSellers.execute(),
        container.listProducts.execute({ pageSize: 100 }),
      ])
      setState({
        products: productsPage.items,
        sellers,
        total: productsPage.total,
        loading: false,
        error: null,
      })
    } catch (cause) {
      setState((current) => ({
        ...current,
        loading: false,
        error: toErrorMessage(cause),
      }))
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return { ...state, reload: load }
}
