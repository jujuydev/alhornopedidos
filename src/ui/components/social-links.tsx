import type { ComponentType } from 'react'
import { CONTACT_CHANNELS, type ContactChannel } from '../../infrastructure/config/site-config'

interface IconProps {
  className?: string
}

/** Burbuja de chat (WhatsApp). */
function WhatsAppIcon({ className = '' }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 5h16v11.5h-8.5L6 20v-3.5H4V5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="10.5" r="1.1" fill="currentColor" />
      <circle cx="12.5" cy="10.5" r="1.1" fill="currentColor" />
      <circle cx="16" cy="10.5" r="1.1" fill="currentColor" />
    </svg>
  )
}

/** Avión de papel (Telegram). */
function TelegramIcon({ className = '' }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 3 14 20 10.5 13.5 3 10.5 21 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Cámara / marco de perfil (Instagram). */
function InstagramIcon({ className = '' }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="16.6" cy="7.4" r="1" fill="currentColor" />
    </svg>
  )
}

/** Sobre (mail). */
function MailIcon({ className = '' }: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" stroke="currentColor" strokeWidth="1.75" />
      <path d="m3 7.5 9 6.5 9-6.5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const ICONS: Record<ContactChannel['id'], ComponentType<IconProps>> = {
  whatsapp: WhatsAppIcon,
  telegram: TelegramIcon,
  instagram: InstagramIcon,
  email: MailIcon,
}

/**
 * Zona de canales de contacto públicos: grilla de tiles estilo terminal que
 * enlazan WhatsApp, Telegram, Instagram y mail. Consume `CONTACT_CHANNELS` de
 * `site-config` (fuente única).
 */
export function SocialLinks() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {CONTACT_CHANNELS.map((channel) => {
        const Icon = ICONS[channel.id]
        return (
          <li key={channel.id} className="min-w-0">
            <a
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              className="chamfer-sm group flex h-full flex-col gap-3 border border-elevado bg-superficie p-4 transition-colors duration-150 hover:border-acento focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-texto-primario"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wide text-acento">
                  &gt; {channel.label}
                </span>
                <Icon className="h-5 w-5 shrink-0 text-texto-primario transition-colors duration-150 group-hover:text-acento" />
              </span>
              <span className="break-all font-mono text-sm leading-relaxed text-texto-primario">
                {channel.handle}
              </span>
              {channel.external && <span className="sr-only">(se abre en una pestaña nueva)</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
