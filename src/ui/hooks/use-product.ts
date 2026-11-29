import { useCallback, useEffect, useState } from 'react'
import type { ProductDetail } from '../../domain/entities/product-detail'
import { container } from '../../infrastructure/di/container'
import { toErrorMessage } from '../../shared/utils/error-message'

interface ProductState {
  product: ProductDetail | null
  loading: boolean
  error: string | null
}

const INITIAL: ProductState = { product: null, loading: true, error: null }

export function useProduct(productId: string) {
  const [state, setState] = useState<ProductState>(INITIAL)

  const load = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    try {
      const product = await container.getProduct.execute(productId)
      setState({ product, loading: false, error: null })
    } catch (cause) {
      setState((current) => ({
        ...current,
        loading: false,
        error: toErrorMessage(cause),
      }))
    }
  }, [productId])

  useEffect(() => {
    void load()
  }, [load])

  return { ...state, reload: load }
}
