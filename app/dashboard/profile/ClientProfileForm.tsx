'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { updateClientProfile } from '@/lib/actions/client'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/ImageUpload'
import { useToast } from '@/components/ui/Toaster'

export function ClientProfileForm({
  full_name,
  whatsapp_number,
  avatar_url,
  city,
}: {
  full_name: string
  whatsapp_number: string
  avatar_url: string | null
  city: string
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [avatar, setAvatar] = useState(avatar_url || '')
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    formData.set('avatar_url', avatar)

    setLoading(true)
    try {
      await updateClientProfile(formData)
      toast('Profile saved.', 'success')
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Something went wrong', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-strong space-y-8 rounded-3xl p-6 shadow-glass sm:p-8"
    >
      <div>
        <label className="mb-2 block font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Profile photo
        </label>
        <ImageUpload initialImage={avatar} onUpload={setAvatar} />
      </div>

      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Full name or business name
        </label>
        <input
          name="full_name"
          type="text"
          required
          defaultValue={full_name}
          placeholder="e.g. Jane Moyo or Acme Ltd"
          className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
        <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Shown on your job posts and client profile page.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            WhatsApp number
          </label>
          <input
            name="whatsapp_number"
            type="tel"
            required
            defaultValue={whatsapp_number}
            placeholder="e.g. 0771234567"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            Shown on your job posts so freelancers can reach you directly.
          </p>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            City
          </label>
          <input
            name="city"
            type="text"
            defaultValue={city}
            placeholder="e.g. Harare"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      <div className="flex justify-end border-t border-black/10 pt-6 dark:border-white/10">
        <Button type="submit" disabled={loading} size="lg">
          {loading ? 'Saving...' : 'Save profile'}
        </Button>
      </div>
    </form>
  )
}
