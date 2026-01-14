import { Skeleton } from "@/shared/ui/skeleton"

export function ContactsSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-56" />
        <Skeleton className="h-9 w-28" />
      </div>

      <div className="rounded-xl border overflow-hidden">
        <div className="grid grid-cols-3 gap-3 p-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-32" />
        </div>

        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-3 gap-3 p-4 border-t">
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-40" />
          </div>
        ))}
      </div>
    </div>
  )
}
