import { Container } from './container'
import { SocialLinks } from './social-links'

/**
 * Footer / manifiesto de la marca + zona de canales de contacto públicos.
 */
export function Footer() {
  return (
    <footer className="border-t border-elevado bg-fondo">
      {/* Cinta de precaución industrial que abre la zona de contacto. */}
      <div className="h-3 stripes-acento opacity-90" aria-hidden="true" />

      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          {/* Marca */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-base uppercase leading-[0.9] tracking-normal">
              Al Horno
              <span className="block text-xs text-texto-secundario">Con el Sistema</span>
            </span>
          </div>

          {/* Encabezado de la zona de contacto */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-acento">&gt;&gt;_</span>
            <h2 className="font-display text-lg uppercase leading-none tracking-normal text-texto-primario">
              // Canales de contacto
            </h2>
          </div>
        </div>

        <div className="mt-8">
          <SocialLinks />
        </div>

        <p className="mt-10 border-t border-elevado pt-6 font-mono text-sm leading-relaxed text-texto-secundario">
          Este sitio es solo un catálogo informativo de productos. No se realizan ni se solicitan
          pagos en línea: los pedidos y su coordinación se gestionan por privado a través de los
          medios de contacto publicados.
        </p>
      </Container>
    </footer>
  )
}
