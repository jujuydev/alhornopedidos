import { Container } from './container'

/**
 * Footer / manifiesto de la marca.
 */
export function Footer() {
  return (
    <footer className="border-t border-concreto bg-pizarra">
      <Container className="py-8">
        <p className="font-mono text-xs leading-relaxed text-ceniza">
          Este sitio es solo un catálogo informativo de productos. No se realizan ni se solicitan
          pagos en línea: los pedidos y su coordinación se gestionan por privado a través de los
          medios de contacto publicados.
        </p>
      </Container>
    </footer>
  )
}
