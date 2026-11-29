import type { ReactNode } from 'react'

type ContainerTag = 'div' | 'section' | 'nav'

interface ContainerProps {
  as?: ContainerTag
  id?: string
  className?: string
  children: ReactNode
}

/**
 * Contenedor full-width del marketplace. Sin tope de ancho; aplica el padding
 * lateral que escala (32/64/96px) para que header, footer y contenido compartan
 * el mismo borde izquierdo/derecho y queden alineados de forma coherente.
 * El padding vertical y el resto del layout van por `className`.
 */
export function Container({ as = 'div', id, className = '', children }: ContainerProps) {
  const Tag = as
  return (
    <Tag id={id} className={`px-8 sm:px-16 lg:px-24 ${className}`}>
      {children}
    </Tag>
  )
}
