'use client'

import { useState } from 'react'
import { Icon } from './icons'

export function DocumentUpload({
  onUpload,
  label = 'Upload document',
  accept = '.pdf,.doc,.docx,.odt,image/*',
  restrictPdf = false,
}: {
  onUpload: (file: { url: string; name: string; format: string }) => void
  label?: string
  accept?: string
  restrictPdf?: boolean
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [pickedName, setPickedName] = useState('')

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    const isPdf = ext === 'pdf' || file.type === 'application/pdf'

    if (restrictPdf && !isPdf) {
      setError('CVs, certificates and licences must be uploaded as a PDF.')
      e.target.value = ''
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Max 10MB.')
      return
    }

    setLoading(true)
    setError('')

    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!)

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
        { method: 'POST', body: formData }
      )
      const data = await res.json()

      if (data.secure_url) {
        setPickedName(file.name)
        onUpload({
          url: data.secure_url,
          name: file.name,
          format: ext || (isPdf ? 'pdf' : ''),
        })
      } else {
        setError(
          data?.error?.message ||
            'Upload failed. Make sure the upload preset allows documents (Auto resource type).'
        )
      }
    } catch {
      setError('Something went wrong during upload.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <label className="glass-input flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-typewriter text-sm font-medium text-gray-900 transition hover:border-brand/40 hover:text-brand dark:text-white">
        <Icon name="book-open" size={16} />
        {loading ? 'Uploading...' : pickedName || label}
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleUpload}
          disabled={loading}
        />
      </label>
      <p className="mt-2 font-typewriter text-xs text-gray-500 dark:text-gray-400">
        {restrictPdf ? 'PDF only. Max 10MB.' : 'PDF, DOC, DOCX or an image. Max 10MB.'}
      </p>
      {error && <p className="mt-1 font-typewriter text-xs text-red-500">{error}</p>}
    </div>
  )
}
