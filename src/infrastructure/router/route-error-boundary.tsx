import { isRouteErrorResponse, useRouteError } from 'react-router'
import { Container } from '../../ui/components/container'

export function RouteErrorBoundary() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `ERROR ${error.status}: ${error.statusText}`
    : 'ERROR: fallo inesperado en el sistema.'

  return (
    <Container className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-mono text-4xl font-bold text-acento">ERROR</p>
      <p className="font-mono text-sm text-texto-secundario">{message}</p>
    </Container>
  )
}
