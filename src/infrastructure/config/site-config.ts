import {
  buildTelegramUrl,
  buildWhatsAppUrl,
} from '../../application/use-cases/build-checkout-link.use-case'

/**
 * Configuración estática del sitio. No hay variables de entorno: GitHub Pages es
 * un host estático, así que los canales de pedido son constantes versionadas.
 * Son los datos de contacto públicos que usa el checkout y la zona de contacto
 * del footer (no son secretos).
 */

/** Número de WhatsApp del emprendimiento (formato internacional, sin `+`). */
export const WHATSAPP_NUMBER = '5491155667552'

/** Usuario de Telegram (sin `@`) para recibir pedidos. */
export const TELEGRAM_HANDLE = 'alhornopedidos'

/** Usuario de Instagram (sin `@`). */
export const INSTAGRAM_HANDLE = 'alhornosistema'

/** URL pública del perfil de Instagram. */
export const INSTAGRAM_URL = 'https://www.instagram.com/alhornosistema/'

/** Casilla de contacto del emprendimiento. */
export const EMAIL = 'alhornopedidos.jujuy@gmail.com'

/** Saludo prellenado para el enlace de WhatsApp de la zona de contacto. */
export const WHATSAPP_GREETING = 'Hola! Quiero hacer un pedido.'

/** Número de WhatsApp en formato legible para personas (mantener en sync con `WHATSAPP_NUMBER`). */
export const WHATSAPP_DISPLAY = '+54 9 11 5667-7552'

export interface ContactChannel {
  /** Identificador estable (también elige el ícono en la UI). */
  id: 'whatsapp' | 'telegram' | 'instagram' | 'email'
  /** Etiqueta corta en mayúsculas, estilo terminal. */
  label: string
  /** Valor visible para personas (número, @usuario o casilla). */
  handle: string
  /** Destino del enlace. */
  href: string
  /** Si el enlace se abre en una pestaña nueva. */
  external: boolean
}

/**
 * Fuente única de los canales de contacto públicos. El checkout sigue usando
 * `WHATSAPP_NUMBER` / `TELEGRAM_HANDLE` junto a los builders para el mensaje
 * prearmado; la zona de contacto del footer consume esta lista.
 */
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WHATSAPP',
    handle: WHATSAPP_DISPLAY,
    href: buildWhatsAppUrl(WHATSAPP_GREETING, WHATSAPP_NUMBER),
    external: true,
  },
  {
    id: 'telegram',
    label: 'TELEGRAM',
    handle: `@${TELEGRAM_HANDLE}`,
    href: buildTelegramUrl(TELEGRAM_HANDLE),
    external: true,
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    handle: `@${INSTAGRAM_HANDLE}`,
    href: INSTAGRAM_URL,
    external: true,
  },
  {
    id: 'email',
    label: 'MAIL',
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
]
