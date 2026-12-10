'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { addPortfolioItem } from '@/lib/actions/portfolio'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/ImageUpload'
import { useToast } from '@/components/ui/Toaster'

export function PortfolioForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!imageUrl) {
      toast('Please upload an image first.', 'error')
      return
    }
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    formData.set('image_url', imageUrl)

    try {
      await addPortfolioItem(formData)
      toast('Portfolio item added successfully!', 'success')
      router.refresh()
      ;(e.target as HTMLFormElement).reset()
      setImageUrl('')
    } catch (err: any) {
      toast(err.message || 'Failed to add item', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong space-y-4 rounded-2xl p-6 shadow-glass">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Image</label>
        <ImageUpload initialImage={null} onUpload={setImageUrl} />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Project Title</label>
        <input name="title" type="text" required placeholder="e.g. E-commerce Website" className="glass-input mt-2 h-11 w-full rounded-xl px-4 text-sm text-gray-900 focus:outline-none dark:text-white" />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
        <textarea name="description" rows={2} placeholder="Brief description..." className="glass-input mt-2 w-full rounded-xl p-4 text-sm text-gray-900 focus:outline-none dark:text-white" />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Link (Optional)</label>
        <input name="link" type="url" placeholder="https://..." className="glass-input mt-2 h-11 w-full rounded-xl px-4 text-sm text-gray-900 focus:outline-none dark:text-white" />
      </div>

      <Button type="submit" disabled={loading} className="w-full">{loading ? 'Adding...' : 'Add to Portfolio'}</Button>
    </form>
  )
}
