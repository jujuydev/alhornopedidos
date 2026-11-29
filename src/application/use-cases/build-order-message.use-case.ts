import type { OrderDraft } from '../../domain/entities/order'
import { DELIVERY_MODE_LABELS, PAYMENT_METHOD_LABELS } from '../../domain/entities/order'
import { formatPrice } from '../../shared/utils/format'

/** Separador horizontal del mensaje (40 guiones). */
const SEPARATOR = '-'.repeat(40)

/** Valor por defecto del campo "día y franja deseada" cuando el cliente no lo completa. */
const DAY_TIME_DEFAULT = 'A convenir'

/**
 * Compila el pedido en el texto formateado estilo terminal que se envía a
 * WhatsApp/Telegram. Es una función pura: mismo draft ⇒ mismo mensaje.
 *
 * El texto respeta los marcadores de WhatsApp (`*bold*`, `_italic_`, `` `mono` ``)
 * para que el mensaje llegue ya formateado al operador.
 */
export function buildOrderMessage(draft: OrderDraft): string {
  const lines: string[] = [
    '>>_ NUEVO PEDIDO // *AL HORNO CON EL SISTEMA*',
    SEPARATOR,
    'Buenas! Quiero activar el horno con esto:',
    '',
    '*CARGA DEL PEDIDO:*',
    ...draft.items.map(
      (item) => `• [${item.quantity}x] ${item.name} — ${formatPrice(item.lineTotal)}`,
    ),
    '',
    `*TOTAL ESTIMADO:* \`${formatPrice(draft.total)}\``,
    '_(A confirmar disponibilidad y seña del 50% / 65%)_',
    '',
    '*LOGÍSTICA Y ENTREGA:*',
    `• *Modalidad:* ${DELIVERY_MODE_LABELS[draft.deliveryMode]}`,
    `• *Zona / Referencia:* ${draft.zone}`,
    `• *Día y franja deseada:* ${draft.dayTime.trim() || DAY_TIME_DEFAULT}`,
    `• *Pago del saldo:* ${PAYMENT_METHOD_LABELS[draft.payment]}`,
  ]

  const notes = draft.notes.trim()
  if (notes) {
    lines.push('', '*NOTAS EXTRA:*', notes)
  }

  lines.push(SEPARATOR, 'Quedo a la espera de que el operador confirme cupo. ¡Gracias!')

  return lines.join('\n')
}
