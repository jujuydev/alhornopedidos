import { useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from 'react-router'
import { DiagonalBars } from '../components/diagonal-bars'
import { ChamferFrame } from '../components/chamfer-frame'
import { Container } from '../components/container'
import {
  CursorSendIcon,
  OvenIcon,
  RadarDeliveryIcon,
  TransferIcon,
} from '../components/protocol-icons'

interface Step {
  number: string
  /** Título corto para el botón del stepper. */
  label: string
  Icon: ComponentType<{ className?: string }>
  /** Título completo mostrado en el panel de detalle. */
  title: string
  points: string[]
}

const STEPS: Step[] = [
  {
    number: '01',
    label: 'ENVÍO DE ORDEN',
    Icon: CursorSendIcon,
    title: 'ENVÍO DE ORDEN (24/7)',
    points: [
      'Armá tu pedido en el catálogo web.',
      'Anticipación ideal: 24 a 72 hs (urgencias a consultar).',
      'Dispará el mensaje prearmado a WhatsApp o Telegram.',
    ],
  },
  {
    number: '02',
    label: 'VALIDACIÓN DE CUPO',
    Icon: OvenIcon,
    title: 'VALIDACIÓN DE CUPO Y RESPUESTA',
    points: [
      'Revisión de horno, insumos y tiempos de entrega.',
      'El operador responde confirmando disponibilidad, horario y monto total.',
    ],
  },
  {
    number: '03',
    label: 'SEÑA DE ACTIVACIÓN',
    Icon: TransferIcon,
    title: 'SEÑA DE ACTIVACIÓN (50% / 65%)',
    points: [
      'Seña obligatoria por transferencia (Alias/CBU).',
      '50% pedidos estándar · 65% pedidos grandes.',
      'Saldo restante contra entrega (transferencia o efectivo).',
    ],
  },
  {
    number: '04',
    label: 'ENTREGA PACTADA',
    Icon: RadarDeliveryIcon,
    title: 'ENTREGA PACTADA',
    points: [
      'Lunes a Viernes: entregas desde las 19:00 hs.',
      'Fines de semana: 09:00 a 19:00 hs.',
      'Retiro: punto de encuentro seguro a 1-2 cuadras.',
    ],
  },
]

/**
 * Página informativa "Cómo Pedir": protocolo de 4 pasos en formato stepper
 * industrial. Los botones del stepper seleccionan el paso; el panel muestra
 * el detalle (ícono + título + puntos) del paso activo.
 */
export function HowToOrderPage() {
  const [activeStep, setActiveStep] = useState(0)
  const step = STEPS[activeStep]

  return (
    <Container as="section" className="py-12">
      {/* CABECERA + PÍLDORAS DE ESTADO */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <DiagonalBars className="h-5 w-14" />
            <h1 className="font-display text-3xl uppercase leading-none tracking-normal text-tiza sm:text-5xl">
              // CÓMO PEDIR
            </h1>
          </div>
          <p className="mt-2 font-mono text-sm uppercase text-ceniza">PROTOCOLO DE PEDIDO — 4 PASOS</p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs">
          <span className="border border-concreto bg-carbon px-3 py-1.5 text-ceniza">
            [PRODUCCIÓN: <strong className="text-tiza">100% A DEMANDA</strong>]
          </span>
          <span className="border border-concreto bg-carbon px-3 py-1.5 text-ceniza">
            [ANTICIPACIÓN: <strong className="text-tiza">24-72 HS</strong>]
          </span>
          <span className="border border-concreto bg-carbon px-3 py-1.5 text-ceniza">
            [RECEPCIÓN: <strong className="text-revolucion">24/7</strong>]
          </span>
        </div>
      </header>

      {/* CINTA DE PRECAUCIÓN INDUSTRIAL */}
      <div className="mt-8 mb-10 h-3 stripes-revolucion opacity-90" aria-hidden="true" />

      {/* STEPPER INDUSTRIAL */}
      <nav aria-label="Pasos del pedido" className="relative mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Línea conectora (solo en pantallas grandes) */}
        <div
          className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-0.5 bg-concreto lg:block"
          aria-hidden="true"
        />

        {STEPS.map((item, index) => {
          const isActive = index === activeStep
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => setActiveStep(index)}
              aria-current={isActive ? 'step' : undefined}
              className="group relative z-10 flex items-center gap-3 border-0 bg-transparent p-0 text-left font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tiza lg:block lg:text-center"
            >
              <span
                className={`chamfer-sm flex h-11 w-11 shrink-0 items-center justify-center border-2 bg-carbon font-display text-lg leading-none transition-colors duration-150 ${
                  isActive ? 'border-revolucion text-revolucion' : 'border-concreto text-ceniza'
                }`}
              >
                {item.number}
              </span>
              <span
                className={`font-mono text-[11px] uppercase leading-tight tracking-wide transition-colors duration-150 ${
                  isActive ? 'text-tiza' : 'text-ceniza'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>

      {/* PANEL DE DETALLE DEL PASO ACTIVO */}
      <ChamferFrame>
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
            <div className="flex shrink-0 flex-col items-center sm:w-16">
              <span className="mb-3 font-mono text-xs font-bold tracking-wider text-revolucion">
                PASO {step.number}
              </span>
              <step.Icon className="h-14 w-14 text-tiza" />
            </div>
            <div>
              <h2 className="font-display text-xl uppercase leading-[1.05] tracking-normal text-tiza sm:text-2xl">
                <span className="mr-1.5 text-revolucion">&gt;&gt;_</span>
                {step.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 font-mono text-sm leading-relaxed text-tiza/90">
                    <span className="font-bold text-revolucion">&gt;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ChamferFrame>

      {/* CTA */}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          to="/"
          className="chamfer-sm inline-block bg-revolucion px-8 py-4 font-mono text-sm font-bold uppercase tracking-wide text-tiza shadow-[0_0_25px_rgba(200,40,40,0.3)] transition-colors duration-150 hover:bg-brasa focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tiza"
        >
          {'>>_ IR AL CATÁLOGO Y ARMAR PEDIDO'}
        </Link>
        <Link
          to="/carrito"
          className="inline-block font-mono text-sm font-bold uppercase tracking-wide text-revolucion transition-colors hover:text-brasa focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tiza"
        >
          {'>> IR AL CARRITO_'}
        </Link>
      </div>
    </Container>
  )
}
