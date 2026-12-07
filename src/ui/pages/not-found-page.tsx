import { Container } from '../components/container'

export function NotFoundPage() {
  return (
    <Container className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-mono text-6xl font-bold text-acento">404</p>
      <p className="font-mono text-sm text-texto-secundario">ERROR 404: Ruta no encontrada en el sistema.</p>
    </Container>
  )
}
