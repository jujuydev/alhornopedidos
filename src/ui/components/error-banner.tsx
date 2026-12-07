export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-4 border border-acento bg-superficie px-4 py-3">
      <p className="font-mono text-sm text-texto-primario">{'> ERROR: '}{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="font-mono text-sm font-bold uppercase text-acento transition-colors hover:text-acento-hover"
        >
          REINTENTAR_
        </button>
      )}
    </div>
  )
}
