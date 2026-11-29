export function LoadingSkeleton() {
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="chamfer-sm animate-pulse bg-carbon">
          <div className="aspect-[4/3] bg-concreto/50" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-2/3 bg-concreto/50" />
            <div className="h-3 w-full bg-concreto/50" />
            <div className="h-3 w-1/2 bg-concreto/50" />
          </div>
        </div>
      ))}
    </div>
  )
}
