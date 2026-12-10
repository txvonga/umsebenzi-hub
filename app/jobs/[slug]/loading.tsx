export default function JobLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-strong animate-pulse rounded-3xl p-8 shadow-glass">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="w-full">
            <div className="mb-3 h-6 w-24 rounded-full bg-gray-200 dark:bg-white/10" />
            <div className="mb-4 h-10 w-3/4 rounded-xl bg-gray-200 dark:bg-white/10" />
            <div className="flex gap-4">
              <div className="h-4 w-32 rounded bg-gray-200 dark:bg-white/10" />
              <div className="h-4 w-24 rounded bg-gray-200 dark:bg-white/10" />
            </div>
          </div>
          <div className="h-20 w-32 shrink-0 rounded-2xl bg-gray-200 dark:bg-white/10" />
        </div>

        <div className="mt-10 border-t border-gray-200/60 pt-8 dark:border-white/10">
          <div className="mb-4 h-6 w-48 rounded bg-gray-200 dark:bg-white/10" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-white/10" />
          </div>
        </div>

        <div className="mt-10 flex h-24 items-center justify-between rounded-2xl bg-gray-200/50 p-6 dark:bg-white/5">
          <div className="h-6 w-48 rounded bg-gray-300 dark:bg-white/10" />
          <div className="h-12 w-32 rounded-xl bg-gray-300 dark:bg-white/10" />
        </div>
      </div>
    </div>
  )
}
