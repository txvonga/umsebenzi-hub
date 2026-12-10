export default function ChatLoading() {
  return (
    <div className="flex h-[calc(100vh-8rem)] animate-pulse flex-col">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-white/10" />
        <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-white/10" />
        <div className="h-6 w-40 rounded bg-gray-200 dark:bg-white/10" />
      </div>

      <div className="glass-strong flex flex-1 flex-col gap-4 overflow-y-auto rounded-3xl p-6 shadow-glass">
        <div className="flex justify-start">
          <div className="h-10 w-48 rounded-2xl rounded-bl-sm bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="flex justify-end">
          <div className="h-10 w-56 rounded-2xl rounded-br-sm bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="flex justify-start">
          <div className="h-10 w-36 rounded-2xl rounded-bl-sm bg-gray-200 dark:bg-white/10" />
        </div>
        <div className="flex justify-end">
          <div className="h-16 w-64 rounded-2xl rounded-br-sm bg-gray-200 dark:bg-white/10" />
        </div>
      </div>

      <div className="mt-4 flex shrink-0 gap-2">
        <div className="glass-strong h-12 flex-1 rounded-xl bg-gray-200/50 dark:bg-white/5" />
        <div className="h-12 w-24 rounded-xl bg-gray-200 dark:bg-white/10" />
      </div>
    </div>
  )
}
