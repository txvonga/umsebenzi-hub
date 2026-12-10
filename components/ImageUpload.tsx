'use client'

import { useState } from 'react'
import { Avatar } from './Avatar'
import { Icon } from './icons'

export function ImageUpload({ initialImage, onUpload }: { initialImage: string | null, onUpload: (url: string) => void }) {
  const [loading, setLoading] = useState(false)
  const [image, setImage] = useState(initialImage)
  const [error, setError] = useState('')

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setError('File is too large. Max 5MB.')
      return
    }

    setLoading(true)
    setError('')
    
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!)

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
      })
      const data = await res.json()
      
      if (data.secure_url) {
        setImage(data.secure_url)
        onUpload(data.secure_url)
      } else {
        setError('Upload failed. Please try again.')
      }
    } catch (err) {
      setError('Something went wrong during upload.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-6">
      <Avatar name="User" src={image} size={80} />
      <div>
        <label className="glass-input flex cursor-pointer min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:border-brand/40 hover:text-brand dark:text-white">
          <Icon name="sparkles" size={16} />
          {loading ? 'Uploading...' : 'Upload Photo'}
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={loading} />
        </label>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">JPG, PNG or WebP. Max 5MB.</p>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    </div>
  )
}
