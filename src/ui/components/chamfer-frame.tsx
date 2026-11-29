import type { ReactNode } from 'react'

type ChamferFrameProps = {
  children: ReactNode
  className?: string
  /** Color del borde fino (1px), expresado como clase de fondo de Tailwind. */
  borderClass?: string
}

/**
 * Contenedor con esquinas cortadas a 45° y borde fino de 1px, mediante el patrón
 * de dos capas (capa exterior = color de borde, capa interior = superficie).
 * El `borderClass` define el borde; para el hover se cambia (ej. `hover:bg-revolucion`).
 */
export function ChamferFrame({ children, className = '', borderClass = 'bg-concreto' }: ChamferFrameProps) {
  return (
    <div className={`chamfer-sm p-px ${borderClass} ${className}`}>
      <div className="chamfer-sm h-full bg-carbon">{children}</div>
    </div>
  )
}
