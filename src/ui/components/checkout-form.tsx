import { useState } from 'react'
import { Link } from 'react-router'
import type { CartItem } from '../../domain/entities/cart'
import type { DeliveryMode, OrderDraft, PaymentMethod } from '../../domain/entities/order'
import { buildOrderMessage } from '../../application/use-cases/build-order-message.use-case'
import {
  buildTelegramUrl,
  buildWhatsAppUrl,
} from '../../application/use-cases/build-checkout-link.use-case'
import { TELEGRAM_HANDLE, WHATSAPP_NUMBER } from '../../infrastructure/config/site-config'

const inputClass =
  'w-full border border-elevado bg-superficie px-3 py-2 font-mono text-sm text-texto-primario placeholder:text-texto-secundario/70 focus:border-acento focus:outline-none'

const DELIVERY_OPTIONS: Array<[DeliveryMode, string]> = [
  ['retiro', 'Retiro en punto'],
  ['envio', 'Envío'],
]

const PAYMENT_OPTIONS: Array<[PaymentMethod, string]> = [
  ['transferencia', 'Transferencia'],
  ['efectivo', 'Efectivo'],
]

/** Arma el borrador del pedido a partir de las líneas del carrito y el formulario. */
function toOrderDraft(
  items: CartItem[],
  total: number,
  deliveryMode: DeliveryMode,
  zone: string,
  dayTime: string,
  payment: PaymentMethod,
  notes: string,
): OrderDraft {
  return {
    items: items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      lineTotal: Number(item.salePrice) * item.quantity,
    })),
    total,
    deliveryMode,
    zone,
    dayTime,
    payment,
    notes,
  }
}

interface CheckoutFormProps {
  items: CartItem[]
  total: number
}

/**
 * Mini-formulario del checkout: completa modalidad, zona, día/franja, pago y notas,
 * arma el mensaje preformateado y lo abre en WhatsApp (prellenado) o Telegram
 * (con el texto copiado al portapapeles). No vacía el carrito.
 */
export function CheckoutForm({ items, total }: CheckoutFormProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode | null>(null)
  const [zone, setZone] = useState('')
  const [dayTime, setDayTime] = useState('')
  const [payment, setPayment] = useState<PaymentMethod | null>(null)
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)

  const complete = deliveryMode !== null && zone.trim() !== '' && payment !== null

  const message = complete
    ? buildOrderMessage(toOrderDraft(items, total, deliveryMode, zone, dayTime, payment, notes))
    : ''

  const whatsAppUrl = complete ? buildWhatsAppUrl(message, WHATSAPP_NUMBER) : undefined
  const telegramUrl = complete ? buildTelegramUrl(TELEGRAM_HANDLE) : undefined

  const copyToClipboard = () => {
    const textarea = document.createElement('textarea')
    textarea.value = message
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, textarea.value.length)
    try {
      document.execCommand('copy')
    } catch {
      void navigator.clipboard?.writeText(message).catch(() => {})
    }
    document.body.removeChild(textarea)
  }

  return (
    <div className="mt-8 border-t border-elevado pt-6">
      <h2 className="font-display text-xl uppercase leading-none tracking-normal text-texto-primario">
        // DATOS DE ENTREGA
      </h2>

      <div className="mt-5 space-y-5">
        <div>
          <span className="font-mono text-xs uppercase text-texto-secundario">Modalidad</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {DELIVERY_OPTIONS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setDeliveryMode(value)}
                aria-pressed={deliveryMode === value}
                className={`border px-3 py-2 font-mono text-sm transition-colors ${
                  deliveryMode === value
                    ? 'border-acento text-acento'
                    : 'border-elevado text-texto-primario hover:border-acento'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="zona" className="font-mono text-xs uppercase text-texto-secundario">
            Zona / Referencia
          </label>
          <input
            id="zona"
            type="text"
            value={zone}
            onChange={(event) => setZone(event.target.value)}
            placeholder="Ej: B° San Pedrito, cerca de..."
            className={`${inputClass} mt-2`}
          />
        </div>

        <div>
          <label htmlFor="dia" className="font-mono text-xs uppercase text-texto-secundario">
            Día y franja deseada
          </label>
          <input
            id="dia"
            type="text"
            value={dayTime}
            onChange={(event) => setDayTime(event.target.value)}
            placeholder="Ej: Viernes después de las 19 hs"
            className={`${inputClass} mt-2`}
          />
        </div>

        <div>
          <span className="font-mono text-xs uppercase text-texto-secundario">Pago del saldo</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PAYMENT_OPTIONS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPayment(value)}
                aria-pressed={payment === value}
                className={`border px-3 py-2 font-mono text-sm transition-colors ${
                  payment === value
                    ? 'border-acento text-acento'
                    : 'border-elevado text-texto-primario hover:border-acento'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="notas" className="font-mono text-xs uppercase text-texto-secundario">
            Notas extra
          </label>
          <textarea
            id="notas"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Ej: Sin nueces / Tocar timbre fuerte"
            rows={3}
            className={`${inputClass} mt-2 resize-none`}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!complete}
          onClick={() => complete && setSent(true)}
          className={`bg-acento px-6 py-3 text-center font-mono text-sm font-bold uppercase tracking-wide text-sobre-acento transition-colors duration-150 ${
            complete ? 'hover:bg-acento-hover' : 'pointer-events-none opacity-40'
          }`}
        >
          {'> ENVIAR POR WHATSAPP_'}
        </a>
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!complete}
          onClick={() => {
            if (!complete) return
            copyToClipboard()
            setSent(true)
          }}
          className={`border border-acento px-6 py-3 text-center font-mono text-sm font-bold uppercase tracking-wide text-acento transition-colors duration-150 ${
            complete ? 'hover:bg-acento hover:text-sobre-acento' : 'pointer-events-none opacity-40'
          }`}
        >
          {'> ENVIAR POR TELEGRAM_'}
        </a>
      </div>

      {sent && (
        <p className="mt-4 font-mono text-sm text-texto-secundario">
          // Pedido armado. El operador te va a confirmar cupo, horario y seña.
        </p>
      )}

      <Link
        to="/como-pedir"
        className="mt-4 inline-block font-mono text-xs uppercase text-texto-secundario transition-colors hover:text-acento"
      >
        {'// VER PROTOCOLO DE PEDIDO'}
      </Link>
    </div>
  )
}
