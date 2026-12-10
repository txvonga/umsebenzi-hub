export default function ProfileLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
        <div className="mt-3 h-4 w-80 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
      </div>

      <div className="glass-strong space-y-6 rounded-3xl p-8 shadow-glass">
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-white/10" />
          <div className="h-11 w-32 animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="border-t border-gray-200/60 pt-6 dark:border-white/10">
          <div className="mb-2 h-4 w-40 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
          <div className="h-11 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div>
          <div className="mb-2 h-4 w-12 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
          <div className="h-32 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <div className="mb-2 h-4 w-24 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
