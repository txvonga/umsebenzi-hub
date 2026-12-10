export default function ProposalsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200 dark:bg-white/10" />
        <div className="mt-3 h-4 w-64 animate-pulse rounded bg-gray-200 dark:bg-white/10" />
      </div>

      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-strong flex animate-pulse flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full">
              <div className="mb-2 h-6 w-1/2 rounded bg-gray-200 dark:bg-white/10" />
              <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-white/10" />
            </div>
            <div className="flex items-center gap-4">
              <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-white/10" />
              <div className="h-5 w-24 rounded bg-gray-200 dark:bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
