'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { addDocument, attachDocumentFile, deleteDocument } from '@/lib/actions/documents'
import { Button } from '@/components/ui/Button'
import { DocumentUpload } from '@/components/DocumentUpload'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

type DocItem = {
  id: string
  title: string
  doc_type: string
  file_url: string | null
  file_name: string | null
  file_format: string | null
  issuer: string | null
  year: string | null
  verification_url: string | null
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

const PDF_ONLY_TYPES = ['cv', 'certificate', 'licence']

function typeLabel(value: string) {
  return DOC_TYPES.find((t) => t.value === value)?.label || value
}

export function DocumentManager({ items }: { items: DocItem[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [docType, setDocType] = useState<string>('cv')
  const [uploaded, setUploaded] = useState<{ url: string; name: string; format: string } | null>(
    null
  )

  const restrictPdf = PDF_ONLY_TYPES.includes(docType)
  const showCertMeta = docType === 'certificate' || docType === 'licence'

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!uploaded) {
      toast('Upload a file first.', 'error')
      return
    }
    if (restrictPdf && uploaded.format !== 'pdf') {
      toast('CVs, certificates and licences must be uploaded as a PDF.', 'error')
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.set('doc_type', docType)
    formData.set('file_url', uploaded.url)
    formData.set('file_name', uploaded.name)
    formData.set('file_format', uploaded.format)

    setLoading(true)
    try {
      await addDocument(formData)
      toast('Document added.', 'success')
      form.reset()
      setUploaded(null)
      setDocType('cv')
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

  const handleAttach = async (
    docId: string,
    file: { url: string; name: string; format: string }
  ) => {
    try {
      const fd = new FormData()
      fd.set('document_id', docId)
      fd.set('file_url', file.url)
      fd.set('file_name', file.name)
      fd.set('file_format', file.format)
      await attachDocumentFile(fd)
      toast('File attached.', 'success')
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Failed to attach file', 'error')
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      {/* Add form */}
      <div>
        <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
          Add a document
        </h2>
        <form
          onSubmit={handleSubmit}
          className="glass-strong space-y-4 rounded-2xl p-6 shadow-glass"
        >
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Document type
            </label>
            <select
              name="doc_type"
              required
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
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
              placeholder={
                docType === 'certificate' || docType === 'licence'
                  ? 'e.g. Electrician Certificate 2024'
                  : docType === 'cv'
                  ? 'e.g. My CV'
                  : 'e.g. Portfolio samples'
              }
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
            <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
              Clients see this title on your profile (certificates and licences) and on your
              proposal when you attach it.
            </p>
          </div>

          {showCertMeta && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                    Issuer (optional)
                  </label>
                  <input
                    name="issuer"
                    type="text"
                    placeholder="e.g. Ministry of Labour"
                    className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                    Year (optional)
                  </label>
                  <input
                    name="year"
                    type="text"
                    placeholder="e.g. 2024"
                    className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
                  Verification link (optional)
                </label>
                <input
                  name="verification_url"
                  type="url"
                  placeholder="https://..."
                  className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
                  Not all certificates have a link. Leave blank if there is none.
                </p>
              </div>
            </>
          )}

          <div>
            <label className="mb-2 block font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              File{restrictPdf ? ' (PDF)' : ''}
            </label>
            <DocumentUpload
              onUpload={setUploaded}
              accept={restrictPdf ? '.pdf,application/pdf' : '.pdf,.doc,.docx,.odt,image/*'}
              restrictPdf={restrictPdf}
            />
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

      {/* List */}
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
              <div key={d.id} className="glass-strong rounded-2xl p-4 shadow-glass">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon name="book-open" size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm text-gray-900 dark:text-white">
                      {d.title}
                    </p>
                    <p className="truncate font-typewriter text-xs text-gray-500 dark:text-gray-400">
                      {typeLabel(d.doc_type)}
                      {d.issuer || d.year
                        ? ` · ${[d.issuer, d.year].filter(Boolean).join(' · ')}`
                        : ''}
                      {d.file_name ? ` · ${d.file_name}` : ''}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {d.file_url && (
                      <a
                        href={d.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-typewriter text-xs font-medium text-brand hover:underline"
                      >
                        View
                      </a>
                    )}
                    {d.verification_url && (
                      <a
                        href={d.verification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-typewriter text-xs font-medium text-brand hover:underline"
                      >
                        Verify
                      </a>
                    )}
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

                {!d.file_url && (
                  <div className="mt-3 pl-[52px]">
                    <DocumentUpload
                      label="Upload PDF"
                      accept=".pdf,application/pdf"
                      restrictPdf
                      onUpload={(file) => handleAttach(d.id, file)}
                    />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
