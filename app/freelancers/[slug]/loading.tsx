export default function FreelancerLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-strong animate-pulse rounded-3xl p-8 shadow-glass">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 shrink-0 rounded-full bg-gray-200 dark:bg-white/10" />
            <div>
              <div className="mb-3 h-8 w-48 rounded-lg bg-gray-200 dark:bg-white/10" />
              <div className="mb-4 h-5 w-64 rounded bg-gray-200 dark:bg-white/10" />
              <div className="flex gap-4">
                <div className="h-4 w-24 rounded bg-gray-200 dark:bg-white/10" />
                <div className="h-4 w-32 rounded bg-gray-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-6 border-y border-gray-200/60 py-6 dark:border-white/10">
          <div className="flex-1">
            <div className="mb-2 h-4 w-20 rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-6 w-24 rounded bg-gray-200 dark:bg-white/10" />
          </div>
          <div className="flex-1">
            <div className="mb-2 h-4 w-24 rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-6 w-20 rounded bg-gray-200 dark:bg-white/10" />
          </div>
          <div className="flex-1 flex justify-end">
            <div className="h-12 w-40 rounded-xl bg-gray-200 dark:bg-white/10" />
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="h-6 w-32 rounded bg-gray-200 dark:bg-white/10" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-white/10" />
            <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  )
}
