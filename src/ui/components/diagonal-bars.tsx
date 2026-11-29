/**
 * Barras diagonales de precaución a 45° (bloque de franjas rojas).
 * El tamaño se controla por className (ancho/alto); el alto suele igualar al
 * título o badge que acompaña.
 */
export function DiagonalBars({ className = 'h-6 w-20' }: { className?: string }) {
  return <div aria-hidden className={`stripes-revolucion ${className}`} />
}
