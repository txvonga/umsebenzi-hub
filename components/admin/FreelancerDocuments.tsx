type Doc = {
  id: string
  title: string
  doc_type: string
  file_url: string | null
  file_name: string | null
  file_format: string | null
  issuer: string | null
  year: string | null
  verification_url: string | null
}

const TYPE_LABELS: Record<string, string> = {
  cv: 'CV',
  certificate: 'Certificate',
  licence: 'Licence',
  id: 'ID',
  portfolio: 'Portfolio',
  other: 'Other',
}

export function FreelancerDocuments({ documents }: { documents: Doc[] }) {
  if (!documents || documents.length === 0) {
    return (
      <p className="mt-3 font-typewriter text-xs text-gray-500 dark:text-gray-400">
        No documents uploaded.
      </p>
    )
  }

  const hasCv = documents.some((d) => d.doc_type === 'cv')
  const hasCert = documents.some(
    (d) => d.doc_type === 'certificate' || d.doc_type === 'licence'
  )

  return (
    <div className="mt-3 rounded-xl border border-black/10 bg-white/40 p-3 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-typewriter text-[11px] uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
          Documents ({documents.length})
        </p>
        <div className="flex gap-1.5">
          <span
            className={`rounded-full px-2 py-0.5 font-typewriter text-[10px] font-bold uppercase tracking-[0.06em] ${
              hasCv
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'
            }`}
          >
            CV
          </span>
          <span
            className={`rounded-full px-2 py-0.5 font-typewriter text-[10px] font-bold uppercase tracking-[0.06em] ${
              hasCert
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'
            }`}
          >
            Cert
          </span>
        </div>
      </div>
      <ul className="space-y-1.5">
        {documents.map((d) => (
          <li key={d.id} className="flex items-start justify-between gap-2 font-typewriter text-xs">
            <div className="min-w-0">
              <span className="block truncate text-gray-900 dark:text-white">{d.title}</span>
              <span className="block truncate text-gray-500 dark:text-gray-400">
                {TYPE_LABELS[d.doc_type] || d.doc_type}
                {d.issuer ? ` · ${d.issuer}` : ''}
                {d.year ? ` · ${d.year}` : ''}
              </span>
            </div>
            <div className="flex shrink-0 gap-2">
              {d.file_url && (
                <a
                  href={d.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  View
                </a>
              )}
              {d.verification_url && (
                <a
                  href={d.verification_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  Verify
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
