const arsFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
})

/**
 * Formatea un precio de venta. Acepta el string decimal que devuelve el BFF
 * (ej. "12.5000") o un número, y lo formatea en pesos argentinos (ej. "$ 12,50").
 */
export function formatPrice(value: string | number): string {
  const amount = typeof value === 'string' ? Number(value) : value
  if (Number.isNaN(amount)) {
    return '—'
  }
  return arsFormatter.format(amount)
}
