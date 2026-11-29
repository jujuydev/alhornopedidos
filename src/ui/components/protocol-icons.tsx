/**
 * Íconos geométricos del protocolo de pedido (4 pasos), versión detallada
 * para el stepper industrial. El trazo principal usa `currentColor` (se hereda
 * del color de texto del padre, ej. `text-tiza`); el acento rojo usa
 * `var(--color-revolucion)` para respetar la paleta cerrada del sistema de diseño.
 */

interface IconProps {
  className?: string
}

/** Paso 01 — Cursor industrial con destellos / Envío de orden (24/7). */
export function CursorSendIcon({ className = '' }: IconProps) {
  return (
    <svg width="48" height="48" viewBox="0 0 52 52" fill="none" className={className} aria-hidden="true">
      {/* Destellos de clic */}
      <path d="M14 8L17 13" stroke="var(--color-revolucion)" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M8 15L13 17" stroke="var(--color-revolucion)" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M22 6V11" stroke="var(--color-revolucion)" strokeWidth="2.5" strokeLinecap="square" />
      {/* Puntero geométrico */}
      <path
        d="M18 16L40 27L29 31L35 42L30 45L24 34L18 41V16Z"
        fill="currentColor"
        stroke="var(--color-pizarra)"
        strokeWidth="1.5"
      />
    </svg>
  )
}

/** Paso 02 — Horno geométrico con perillas y llama / Validación de cupo. */
export function OvenIcon({ className = '' }: IconProps) {
  return (
    <svg width="48" height="48" viewBox="0 0 52 52" fill="none" className={className} aria-hidden="true">
      {/* Patas industriales */}
      <path d="M15 44v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M37 44v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      {/* Carcasa exterior con bisel */}
      <path d="M12 8h28l4 4v24l-4 4H12l-4-4V12l4-4Z" stroke="currentColor" strokeWidth="2.5" />
      {/* Panel superior de control */}
      <path d="M8 16h36" stroke="currentColor" strokeWidth="2" />
      {/* Perillas */}
      <circle cx="15" cy="12" r="1.6" fill="var(--color-revolucion)" />
      <circle cx="21" cy="12" r="1.6" fill="currentColor" />
      <path d="M27 12h6" stroke="currentColor" strokeWidth="2" />
      {/* Puerta / visor */}
      <rect x="16" y="21" width="20" height="15" stroke="currentColor" strokeWidth="2" />
      {/* Llama geométrica central */}
      <path d="M26 24l4.5 6-4.5 4.5-4.5-4.5 4.5-6Z" stroke="var(--color-revolucion)" strokeWidth="2" />
    </svg>
  )
}

/** Paso 03 — Módulo / tarjeta de transferencia con chip / Seña de activación. */
export function TransferIcon({ className = '' }: IconProps) {
  return (
    <svg width="48" height="48" viewBox="0 0 52 52" fill="none" className={className} aria-hidden="true">
      {/* Cuerpo de tarjeta con esquinas cortadas */}
      <path d="M8 14l4-4h28l4 4v24l-4 4H12l-4-4V14Z" stroke="currentColor" strokeWidth="2.5" />
      {/* Banda superior */}
      <path d="M4 22h44" stroke="currentColor" strokeWidth="2" />
      {/* Chip metálico */}
      <rect x="14" y="27" width="9" height="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18.5 27v7" stroke="currentColor" strokeWidth="1.5" />
      {/* Indicador de transferencia (doble nodo rojo) */}
      <circle cx="29" cy="30.5" r="2.2" fill="var(--color-revolucion)" />
      <circle cx="36" cy="30.5" r="2.2" fill="var(--color-revolucion)" />
      <path d="M31.2 30.5h2.6" stroke="var(--color-revolucion)" strokeWidth="1.5" />
      {/* Línea de datos inferior */}
      <path d="M10 39h24" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
    </svg>
  )
}

/** Paso 04 — Radar / mira de punto de encuentro / Entrega pactada. */
export function RadarDeliveryIcon({ className = '' }: IconProps) {
  return (
    <svg width="48" height="48" viewBox="0 0 52 52" fill="none" className={className} aria-hidden="true">
      {/* Anillo exterior */}
      <circle cx="26" cy="26" r="18" stroke="currentColor" strokeWidth="2" />
      {/* Anillo interior */}
      <circle cx="26" cy="26" r="10" stroke="currentColor" strokeWidth="1.5" />
      {/* Ejes de mira */}
      <path d="M26 4v6M26 42v6M4 26h6M42 26h6" stroke="currentColor" strokeWidth="2" />
      {/* Punto exacto de entrega */}
      <circle cx="26" cy="26" r="4" fill="var(--color-revolucion)" />
    </svg>
  )
}
