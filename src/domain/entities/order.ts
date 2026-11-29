/** Modalidad de entrega del pedido. */
export type DeliveryMode = 'retiro' | 'envio'

/** Método de pago del saldo restante (la seña siempre es por transferencia). */
export type PaymentMethod = 'transferencia' | 'efectivo'

/** Etiquetas visibles de cada modalidad de entrega (copy del mensaje). */
export const DELIVERY_MODE_LABELS: Record<DeliveryMode, string> = {
  retiro: 'Retiro en punto',
  envio: 'Envío',
}

/** Etiquetas visibles de cada método de pago (copy del mensaje). */
export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  transferencia: 'Transferencia',
  efectivo: 'Efectivo',
}

/** Una línea del pedido a enviar (producto/variante con su total de línea). */
export interface OrderItem {
  name: string
  quantity: number
  /** Total de la línea: precio unitario × cantidad. */
  lineTotal: number
}

/** Datos completos del pedido que alimentan el mensaje de WhatsApp/Telegram. */
export interface OrderDraft {
  items: OrderItem[]
  total: number
  deliveryMode: DeliveryMode
  /** Barrio / zona / referencia para la entrega. */
  zone: string
  /** Día y franja deseada; vacío ⇒ "A convenir". */
  dayTime: string
  payment: PaymentMethod
  /** Notas extra (opcional); vacío ⇒ se omite la sección. */
  notes: string
}
