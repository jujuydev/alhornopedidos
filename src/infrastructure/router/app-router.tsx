import { createBrowserRouter } from 'react-router'
import { routes } from './routes'

/**
 * Basename = subpath público de GitHub Pages (project site), sin barra final.
 * En build el base de Vite es `/alhornoconelsistema/`, así que el router recorta
 * el sufijo para matchear `/`, `/products/:id`, etc.
 */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export const router = createBrowserRouter(routes, { basename })
