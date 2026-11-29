import { CircuitTrace } from './circuit-trace'
import { DiagonalBars } from './diagonal-bars'
import { Container } from './container'

/**
 * Banner principal: disposición en dos columnas asimétricas sobre fondo
 * texturizado, título masivo display, bloque rojo sólido, barras diagonales y CTA.
 */
export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-concreto bg-pizarra bg-noise">
      <CircuitTrace className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />

      <Container className="relative grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <div className="flex items-center gap-3">
            <DiagonalBars className="h-6 w-16" />
            <span className="font-mono text-xs uppercase tracking-wide text-ceniza">// MARKETPLACE</span>
          </div>

          <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-normal text-tiza md:text-7xl">
            Un nuevo sistema acaba de instalarse en tu zona.
          </h1>

          <div className="mt-6 inline-block bg-revolucion px-4 py-2 font-display text-xl uppercase leading-none tracking-normal text-tiza">
            Dulce + Salado
          </div>

          <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-ceniza">
            Elaboración artesanal. Pedidos por encargo. Consultá el menú y reservá por WhatsApp.
          </p>

          <div className="mt-8">
            <a
              href="#catalogo"
              className="inline-block bg-revolucion px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-tiza transition-colors duration-150 hover:bg-brasa"
            >
              {'> EXPLORAR MENÚ_'}
            </a>
          </div>
        </div>

        {/* Fotografía de producto (placeholder de alto contraste, hasta tener el set real). */}
        <div className="relative">
          <div className="chamfer-sm flex aspect-[4/3] items-center justify-center border border-concreto bg-carbon bg-noise">
            <span className="font-display text-6xl uppercase text-tiza/15">AL HORNO_</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
