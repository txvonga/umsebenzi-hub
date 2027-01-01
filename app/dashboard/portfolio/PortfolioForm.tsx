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
        <label className="mb-2 block font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Proof image
        </label>
        <ImageUpload initialImage={null} onUpload={setImageUrl} />
        <p className="mt-2 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Upload a screenshot, photo of your work, or certificate. This is your proof of work.
        </p>
      </div>

      <div>
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Project title
        </label>
        <input
          name="title"
          type="text"
          required
          placeholder="e.g. E-commerce Website for local retailer"
          className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
      </div>

      <div>
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          What you did
        </label>
        <textarea
          name="description"
          rows={2}
          placeholder="Brief description of the project and your role..."
          className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Your role
          </label>
          <input
            name="role"
            type="text"
            placeholder="e.g. Lead Developer, Designer"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>
          <input
            name="category"
            type="text"
            placeholder="e.g. Web Development"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Client / employer (optional)
          </label>
          <input
            name="client_name"
            type="text"
            placeholder="e.g. Acme Ltd"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Completed (optional)
          </label>
          <input
            name="completed_at"
            type="date"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      <div>
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Link (optional)
        </label>
        <input
          name="link"
          type="url"
          placeholder="https://..."
          className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Adding...' : 'Add to Portfolio'}
      </Button>
    </form>
  )
}
