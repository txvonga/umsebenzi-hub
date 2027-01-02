'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { addDocument, deleteDocument } from '@/lib/actions/documents'
import { Button } from '@/components/ui/Button'
import { DocumentUpload } from '@/components/DocumentUpload'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

type DocItem = {
  id: string
  title: string
  doc_type: string
  file_url: string
  file_name: string | null
  file_format: string | null
  created_at: string
}

const DOC_TYPES = [
  { value: 'cv', label: 'CV / Resume' },
  { value: 'certificate', label: 'Certificate' },
  { value: 'licence', label: 'Licence / Permit' },
  { value: 'id', label: 'ID document' },
  { value: 'portfolio', label: 'Portfolio / Samples' },
  { value: 'other', label: 'Other' },
] as const

function typeLabel(value: string) {
  return DOC_TYPES.find((t) => t.value === value)?.label || value
}

export function DocumentManager({ items }: { items: DocItem[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [uploaded, setUploaded] = useState<{ url: string; name: string; format: string } | null>(
    null
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!uploaded) {
      toast('Upload a file first.', 'error')
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.set('file_url', uploaded.url)
    formData.set('file_name', uploaded.name)
    formData.set('file_format', uploaded.format)

    setLoading(true)
    try {
      await addDocument(formData)
      toast('Document added.', 'success')
      form.reset()
      setUploaded(null)
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Failed to add document', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        'Remove this document from your library? Proposals you already submitted keep their own copy.'
      )
    ) {
      return
    }
    setDeletingId(id)
    try {
      await deleteDocument(id)
      toast('Document removed.', 'success')
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Failed to remove document', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
          Add a document
        </h2>
        <form onSubmit={handleSubmit} className="glass-strong space-y-4 rounded-2xl p-6 shadow-glass">
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Document type
            </label>
            <select
              name="doc_type"
              required
              defaultValue="cv"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            >
              {DOC_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Title
            </label>
            <input
              name="title"
              type="text"
              required
              placeholder="e.g. Electrician Certificate 2024"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
            <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
              Clients see this title on your proposal.
            </p>
          </div>

          <div>
            <label className="mb-2 block font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              File
            </label>
            <DocumentUpload onUpload={setUploaded} />
            {uploaded && (
              <p className="mt-2 font-typewriter text-xs text-emerald-600 dark:text-emerald-400">
                Uploaded: {uploaded.name}
              </p>
            )}
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Adding...' : 'Add to library'}
          </Button>
        </form>
      </div>

      <div>
        <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
          Your documents ({items.length}/20)
        </h2>
        <div className="space-y-3">
          {items.length === 0 ? (
            <div className="glass-strong rounded-2xl p-6 text-center shadow-glass">
              <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                No documents yet. Upload your CV, certificates, licences or ID here.
              </p>
            </div>
          ) : (
            items.map((d) => (
              <div
                key={d.id}
                className="glass-strong flex items-start gap-3 rounded-2xl p-4 shadow-glass"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon name="book-open" size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm text-gray-900 dark:text-white">
                    {d.title}
                  </p>
                  <p className="truncate font-typewriter text-xs text-gray-500 dark:text-gray-400">
                    {typeLabel(d.doc_type)}
                    {d.file_name ? ` · ${d.file_name}` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={d.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-typewriter text-xs font-medium text-brand hover:underline"
                  >
                    View
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(d.id)}
                    disabled={deletingId === d.id}
                    className="font-typewriter text-xs font-medium text-red-500 hover:text-red-700 disabled:opacity-50"
                  >
                    {deletingId === d.id ? '...' : 'Remove'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
