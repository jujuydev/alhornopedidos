import { CircuitTrace } from "./circuit-trace";
import { DiagonalBars } from "./diagonal-bars";
import { Container } from "./container";

/**
 * Banner principal: disposición en dos columnas asimétricas sobre fondo
 * texturizado, título masivo display, bloque rojo sólido, barras diagonales y CTA.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-elevado bg-fondo bg-noise"
    >
      <CircuitTrace className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />

      <Container className="relative grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <div className="flex items-center gap-3">
            <DiagonalBars className="h-6 w-16" />
            <span className="font-mono text-xs uppercase tracking-wide text-texto-secundario">
              // MARKETPLACE
            </span>
          </div>

          <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-normal text-texto-primario md:text-7xl">
            Un nuevo sistema acaba de instalarse en tu zona.
          </h1>

          <div className="mt-6 inline-block bg-acento px-4 py-2 font-display text-xl uppercase leading-none tracking-normal text-sobre-acento">
            Dulce + Salado
          </div>

          <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-texto-secundario">
            Elaboración artesanal. Pedidos por encargo. Consultá el menú y
            reservá por WhatsApp.
          </p>

          <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-texto-secundario">
            Los envios se realizan dentro del barrio Santa Rita y barrios
            cercanos, consulta por tu zona.
          </p>

          <div className="mt-8">
            <a
              href="#catalogo"
              className="inline-block bg-acento px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-sobre-acento transition-colors duration-150 hover:bg-acento-hover"
            >
              {"> EXPLORAR MENÚ_"}
            </a>
          </div>
        </div>

        {/* Fotografía de producto (promo). */}
        <div className="relative">
          <div className="chamfer-sm aspect-[768/1377] overflow-hidden border border-elevado bg-superficie bg-noise">
            <img
              src={`${import.meta.env.BASE_URL}assets/promo_pan_dulce_hasta_el_15_diciembre.jpg`}
              alt="Promo preventa pan dulce"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
