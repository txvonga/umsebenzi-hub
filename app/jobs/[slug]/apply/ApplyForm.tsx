'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { submitProposal } from '@/lib/actions/proposals'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

type RequiredDoc = { label: string; required: boolean }

type MyDoc = {
  id: string
  title: string
  doc_type: string
  file_url: string
  file_name: string | null
}

const DOC_TYPE_LABELS: Record<string, string> = {
  cv: 'CV / Resume',
  certificate: 'Certificate',
  licence: 'Licence / Permit',
  id: 'ID document',
  portfolio: 'Portfolio / Samples',
  other: 'Other',
}

function matchesRequired(doc: MyDoc, req: RequiredDoc) {
  const needle = req.label.toLowerCase()
  const typeLabel = (DOC_TYPE_LABELS[doc.doc_type] || '').toLowerCase()
  return (
    doc.title.toLowerCase().includes(needle) ||
    doc.doc_type.toLowerCase().includes(needle) ||
    typeLabel.includes(needle) ||
    needle.includes(doc.doc_type.toLowerCase())
  )
}

export function ApplyForm({
  jobId,
  jobTitle,
  clientName,
  requiredDocuments = [],
  myDocuments = [],
}: {
  jobId: string
  jobTitle?: string
  clientName?: string
  requiredDocuments?: RequiredDoc[]
  myDocuments?: MyDoc[]
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  function toggle(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const selectedDocs = useMemo(
    () => myDocuments.filter((d) => selectedIds.includes(d.id)),
    [myDocuments, selectedIds]
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const cover = ((formData.get('cover_letter') as string) || '').trim()
    if (cover.length < 50) {
      toast('Cover letter must be at least 50 characters.', 'error')
      return
    }

    formData.set(
      'attached_documents',
      JSON.stringify(
        selectedDocs.map((d) => ({
          id: d.id,
          title: d.title,
          doc_type: d.doc_type,
          file_url: d.file_url,
          file_name: d.file_name,
        }))
      )
    )

    setLoading(true)
    try {
      await submitProposal(formData)
      toast('Proposal submitted. The client gets an email right away.', 'success')
      router.push('/dashboard/proposals')
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Failed to submit proposal', 'error')
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-strong space-y-6 rounded-3xl p-5 shadow-glass sm:p-8"
    >
      <input type="hidden" name="job_id" value={jobId} />

      {(jobTitle || clientName) && (
        <div className="rounded-2xl border border-black/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="font-typewriter text-xs uppercase tracking-[0.1em] text-gray-500 dark:text-gray-400">
            Applying to
          </p>
          <p className="mt-1 font-display text-lg text-gray-900 dark:text-white">{jobTitle}</p>
          {clientName && (
            <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
              {clientName}
            </p>
          )}
        </div>
      )}

      <div>
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Cover letter
        </label>
        <textarea
          name="cover_letter"
          rows={6}
          required
          minLength={50}
          placeholder="Introduce yourself and explain how you will deliver this work (at least 50 characters)..."
          className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
        <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Minimum 50 characters. Mention relevant experience, certifications or similar projects.
        </p>
      </div>

      {/* Required documents asked for by the client */}
      {requiredDocuments.length > 0 && (
        <div className="rounded-2xl border border-brand/25 bg-brand/5 p-4 sm:p-5">
          <h3 className="font-display text-base text-gray-900 dark:text-white">
            Documents the client requires
          </h3>
          <p className="mt-1 font-typewriter text-xs text-gray-600 dark:text-gray-400">
            Attach these from your document library below. The client sees only the files you tick.
          </p>
          <ul className="mt-3 space-y-1.5">
            {requiredDocuments.map((r, i) => {
              const covered = selectedDocs.some((d) => matchesRequired(d, r))
              return (
                <li
                  key={i}
                  className="flex items-center gap-2 font-typewriter text-sm text-gray-700 dark:text-gray-300"
                >
                  <Icon
                    name={covered ? 'check-badge' : 'alert'}
                    size={16}
                    className={covered ? 'text-emerald-500' : 'text-amber-500'}
                  />
                  <span>
                    {r.label}
                    {!r.required && (
                      <span className="ml-1 text-xs text-gray-500">(optional)</span>
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* Attach from your document library */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-base text-gray-900 dark:text-white">
            Attach your documents
          </h3>
          <Link
            href="/dashboard/documents"
            className="font-typewriter text-xs font-medium text-brand hover:underline"
          >
            Manage documents
          </Link>
        </div>
        <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Upload your CV, certificates, licences or ID once in your document library, then tick
          which ones to attach to this proposal.
        </p>

        {myDocuments.length === 0 ? (
          <div className="mt-3 rounded-xl border border-black/10 bg-white/40 p-4 font-typewriter text-sm text-gray-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400">
            You have not uploaded any documents yet.{' '}
            <Link href="/dashboard/documents" className="font-medium text-brand hover:underline">
              Upload your CV or certificates
            </Link>
            .
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {myDocuments.map((d) => (
              <li key={d.id}>
                <label className="glass flex cursor-pointer items-start gap-3 rounded-xl p-3 transition hover:border-brand/30">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(d.id)}
                    onChange={() => toggle(d.id)}
                    className="mt-1 h-4 w-4 accent-brand"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm text-gray-900 dark:text-white">
                      {d.title}
                    </span>
                    <span className="block font-typewriter text-xs text-gray-500 dark:text-gray-400">
                      {DOC_TYPE_LABELS[d.doc_type] || d.doc_type}
                      {d.file_name ? ` · ${d.file_name}` : ''}
                    </span>
                  </span>
                  <a
                    href={d.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 font-typewriter text-xs font-medium text-brand hover:underline"
                  >
                    Preview
                  </a>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Rate */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <h3 className="font-display text-base text-gray-900 dark:text-white">Your proposed rate</h3>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_160px]">
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Proposed amount
            </label>
            <input
              name="proposed_rate"
              type="number"
              min="1"
              step="0.01"
              required
              placeholder="e.g. 150"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
          </div>
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Currency
            </label>
            <select
              name="currency"
              required
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            >
              <option value="USD">USD ($)</option>
              <option value="ZiG">ZiG</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-black/10 pt-6 sm:flex-row sm:justify-end dark:border-white/10">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={loading} className="w-full sm:w-auto">
          {loading ? 'Submitting...' : 'Submit proposal'}
        </Button>
      </div>
    </form>
  )
}
