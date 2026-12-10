export default function ClientLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-strong animate-pulse rounded-3xl p-8 shadow-glass">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="h-24 w-24 shrink-0 rounded-full bg-gray-200 dark:bg-white/10" />
          <div className="w-full text-center sm:text-left">
            <div className="mx-auto mb-3 h-8 w-48 rounded-lg bg-gray-200 dark:bg-white/10 sm:mx-0" />
            <div className="mx-auto mb-6 flex justify-center gap-4 sm:justify-start">
              <div className="h-4 w-24 rounded bg-gray-200 dark:bg-white/10" />
              <div className="h-4 w-32 rounded bg-gray-200 dark:bg-white/10" />
            </div>
            <div className="h-16 w-full rounded-2xl bg-gray-200 dark:bg-white/10" />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-6 h-8 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="glass-strong h-64 animate-pulse rounded-2xl bg-gray-100/50 dark:bg-white/5" />
          ))}
        </div>
      </div>
    </div>
  )
}
