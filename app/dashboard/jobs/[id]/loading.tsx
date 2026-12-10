export default function ManageJobLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="mb-4 h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
        <div className="h-8 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
        <div className="mt-3 h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
      </div>

      <div className="space-y-6">
        <div className="h-6 w-48 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
        {[1, 2].map((i) => (
          <div key={i} className="glass-strong animate-pulse rounded-2xl p-6 shadow-glass">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-white/10" />
              <div className="flex-1">
                <div className="mb-2 h-6 w-40 rounded bg-gray-200 dark:bg-white/10" />
                <div className="mb-4 h-4 w-56 rounded bg-gray-200 dark:bg-white/10" />
                <div className="h-24 w-full rounded-xl bg-gray-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
