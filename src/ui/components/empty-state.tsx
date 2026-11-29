export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mt-6 border border-dashed border-concreto bg-carbon px-8 py-12 text-center">
      <p className="font-mono text-sm text-tiza">{title}</p>
      {description && <p className="mt-1 font-mono text-xs text-ceniza">{description}</p>}
    </div>
  )
}
