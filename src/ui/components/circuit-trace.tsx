/**
 * Trazos de circuitos integrados decorativos (líneas finas + nodos) en
 * `var(--color-elevado)` para que sigan la paleta del tema activo.
 * Se usa como marca de agua detrás del hero o desde los bordes de contenedores.
 * Decorativo: `aria-hidden` y sin significado semántico.
 */
export function CircuitTrace({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 400 200"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g style={{ stroke: 'var(--color-elevado)' }} strokeWidth="1">
        <path d="M0 30 H120 V80 H200" />
        <path d="M400 40 H280 V120 H240" />
        <path d="M40 200 V140 H160" />
        <path d="M360 0 V60 H300" />
        <path d="M0 150 H60 V110" />
        <path d="M200 0 V60 H140" />
      </g>
      <g style={{ fill: 'var(--color-elevado)' }}>
        <circle cx="120" cy="30" r="3" />
        <circle cx="200" cy="80" r="3" />
        <circle cx="280" cy="40" r="3" />
        <circle cx="240" cy="120" r="3" />
        <circle cx="160" cy="140" r="3" />
        <circle cx="300" cy="60" r="3" />
        <circle cx="60" cy="150" r="3" />
        <circle cx="140" cy="60" r="3" />
      </g>
    </svg>
  )
}
