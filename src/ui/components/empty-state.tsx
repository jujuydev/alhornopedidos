export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mt-6 border border-dashed border-elevado bg-superficie px-8 py-12 text-center">
      <p className="font-mono text-sm text-texto-primario">{title}</p>
      {description && <p className="mt-1 font-mono text-xs text-texto-secundario">{description}</p>}
    </div>
  )
}
