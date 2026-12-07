import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'primary' | 'ghost'

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-acento text-sobre-acento hover:bg-acento-hover',
  ghost: 'border border-elevado text-texto-primario hover:border-acento hover:text-acento',
}

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: Variant
}

/**
 * Botón rectangular (sin redondeo) con texto mono bold, estilo terminal.
 * El texto ya incluye los prefijos de consola (`>`, `>>`) cuando corresponde.
 */
export function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      type={rest.type ?? 'button'}
      className={`px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide transition-colors duration-150 ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
