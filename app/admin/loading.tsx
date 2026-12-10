export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
        <div className="mt-3 h-4 w-48 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex justify-between">
            <div className="h-6 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-6 w-10 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
          </div>
          <div className="glass-strong h-32 animate-pulse rounded-2xl bg-gray-100/50 dark:bg-white/5" />
          <div className="glass-strong h-32 animate-pulse rounded-2xl bg-gray-100/50 dark:bg-white/5" />
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between">
            <div className="h-6 w-40 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-6 w-10 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
          </div>
          <div className="glass-strong h-32 animate-pulse rounded-2xl bg-gray-100/50 dark:bg-white/5" />
        </div>
      </div>
    </div>
  )
}
