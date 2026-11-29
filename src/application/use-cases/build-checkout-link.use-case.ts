/**
 * Construye el enlace directo de WhatsApp (`https://wa.me/...`) con el mensaje
 * prellenado vía `?text=`. El número se normaliza a solo dígitos (sin `+`, espacios
 * ni guiones).
 */
export function buildWhatsAppUrl(message: string, phoneNumber: string): string {
  const digits = phoneNumber.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/**
 * Construye el enlace directo de Telegram (`https://t.me/<usuario>`). Telegram no
 * permite prellenar el texto de un chat por URL, así que solo abre la conversación.
 */
export function buildTelegramUrl(handle: string): string {
  return `https://t.me/${handle.replace(/^@/, '')}`
}
