import type { RouteObject } from 'react-router'
import { CartPage } from '../../ui/pages/cart-page'
import { HomePage } from '../../ui/pages/home-page'
import { HowToOrderPage } from '../../ui/pages/how-to-order-page'
import { NotFoundPage } from '../../ui/pages/not-found-page'
import { ProductPage } from '../../ui/pages/product-page'
import { MainLayout } from './layouts/main-layout'
import { RouteErrorBoundary } from './route-error-boundary'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: MainLayout,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, Component: HomePage },
      { path: 'products/:productId', Component: ProductPage },
      { path: 'carrito', Component: CartPage },
      { path: 'como-pedir', Component: HowToOrderPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
