'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { updateFreelancerProfile } from '@/lib/actions/freelancer'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/ImageUpload'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

type Certification = {
  name: string
  issuer: string
  year: string
  url: string
}

export function ProfileForm({
  profile,
  categories,
  whatsapp_number,
  existingSkills,
  avatar_url,
}: {
  profile: any
  categories: any[]
  whatsapp_number: string
  existingSkills: string[]
  avatar_url: string | null
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [newAvatarUrl, setNewAvatarUrl] = useState(avatar_url || '')
  const { toast } = useToast()

  const initialCerts: Certification[] = Array.isArray(profile?.certifications)
    ? profile.certifications
    : []
  const [certs, setCerts] = useState<Certification[]>(initialCerts)
  const [workMode, setWorkMode] = useState<string>(profile?.work_mode || 'remote')

  function addCert() {
    setCerts((c) => [...c, { name: '', issuer: '', year: '', url: '' }])
  }
  function updateCert(i: number, patch: Partial<Certification>) {
    setCerts((c) => c.map((item, idx) => (idx === i ? { ...item, ...patch } : item)))
  }
  function removeCert(i: number) {
    setCerts((c) => c.filter((_, idx) => idx !== i))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const hourly = parseFloat((formData.get('hourly_rate') as string) || '0')
    const monthly = parseFloat((formData.get('monthly_rate') as string) || '0')
    const projectFrom = parseFloat((formData.get('project_from') as string) || '0')
    if (!hourly && !monthly && !projectFrom) {
      toast('Please add at least one rate — hourly, monthly, or project-from.', 'error')
      return
    }

    const cleanedCerts = certs.filter((c) => c.name.trim())
    formData.set('certifications', JSON.stringify(cleanedCerts))
    formData.set('avatar_url', newAvatarUrl)
    formData.set('work_mode', workMode)

    setLoading(true)
    try {
      await updateFreelancerProfile(formData)
      toast('Profile saved! It will be reviewed by an admin shortly.', 'success')
      router.refresh()
    } catch (err: any) {
      toast(err.message || 'Something went wrong', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong space-y-8 rounded-3xl p-6 shadow-glass sm:p-8">
      {/* ── Photo ── */}
      <div>
        <label className="mb-2 block font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Profile Photo
        </label>
        <ImageUpload initialImage={newAvatarUrl} onUpload={setNewAvatarUrl} />
      </div>

      {/* ── Basic info ── */}
      <div className="space-y-5 border-t border-black/10 pt-6 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Professional Headline
          </label>
          <input
            name="headline"
            type="text"
            required
            defaultValue={profile?.headline || ''}
            placeholder="e.g. Certified electrician available for projects & consulting"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Bio
          </label>
          <textarea
            name="bio"
            rows={5}
            required
            defaultValue={profile?.bio || ''}
            placeholder="Tell clients about your experience, projects you have delivered, and how you can help them..."
            className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            What you offer
          </label>
          <textarea
            name="offerings"
            rows={3}
            defaultValue={profile?.offerings || ''}
            placeholder="e.g. Project delivery, consulting, remote assistance, or in-person work. Mention what you specialise in."
            className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            Describe the kind of work you take on — projects, expertise, consulting, or remote help.
          </p>
        </div>
      </div>

      {/* ── Contact + location ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            WhatsApp Number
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
            We will convert this to +263 format automatically.
          </p>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            City
          </label>
          <input
            name="city"
            type="text"
            defaultValue={profile?.city || ''}
            placeholder="e.g. Harare, Bulawayo, Mutare"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            Optional — helps clients find talent nearby when meeting in person.
          </p>
        </div>
      </div>

      {/* ── Skills + category ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Skills (comma separated)
          </label>
          <input
            name="skills"
            type="text"
            defaultValue={existingSkills.join(', ')}
            placeholder="e.g. React, Next.js, Tailwind, Electrical Wiring"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>
          <select
            name="category_id"
            required
            defaultValue={profile?.category_id || ''}
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="" disabled>Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Availability + work mode ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-3 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Availability
          </label>
          <select
            name="availability"
            required
            defaultValue={profile?.availability || 'available'}
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="available">Available for work</option>
            <option value="busy">Busy (but open to offers)</option>
            <option value="unavailable">Not available</option>
          </select>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Work Mode
          </label>
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid (remote + in-person)</option>
            <option value="on_site">On-site (in person)</option>
          </select>
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            {workMode === 'on_site'
              ? 'Clients will expect to meet you in person.'
              : workMode === 'hybrid'
              ? 'You can work remotely and meet in person when needed.'
              : 'You work remotely — no travel required.'}
          </p>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Experience Level
          </label>
          <select
            name="experience_level"
            required
            defaultValue={profile?.experience_level || 'intermediate'}
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="entry">Entry Level</option>
            <option value="intermediate">Intermediate</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>

      {/* ── Rates ── */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <h3 className="font-display text-lg text-gray-900 dark:text-white">Your rates</h3>
        <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Add at least one rate. Hourly is required for the directory; add monthly or project-from
          if you offer those.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Hourly Rate
            </label>
            <input
              name="hourly_rate"
              type="number"
              min="0"
              step="0.01"
              defaultValue={profile?.hourly_rate ?? ''}
              placeholder="25"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Monthly Rate
            </label>
            <input
              name="monthly_rate"
              type="number"
              min="0"
              step="0.01"
              defaultValue={profile?.monthly_rate ?? ''}
              placeholder="e.g. 800"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Project from
            </label>
            <input
              name="project_from"
              type="number"
              min="0"
              step="0.01"
              defaultValue={profile?.project_from ?? ''}
              placeholder="e.g. 150"
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
          </div>
        </div>

        <div className="mt-5 max-w-xs">
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Currency
          </label>
          <select
            name="currency"
            required
            defaultValue={profile?.currency || 'USD'}
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="USD">USD ($)</option>
            <option value="ZiG">ZiG</option>
          </select>
        </div>
      </div>

      {/* ── Certifications ── */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg text-gray-900 dark:text-white">Certifications</h3>
            <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
              Add certifications or licences clients can verify (optional).
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addCert}
            className="shrink-0"
          >
            <Icon name="plus" size={14} /> Add
          </Button>
        </div>

        {certs.length === 0 ? (
          <p className="mt-4 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            No certifications added yet.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {certs.map((c, i) => (
              <div
                key={i}
                className="glass grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-[1.2fr_1fr_80px_1fr_auto]"
              >
                <input
                  type="text"
                  placeholder="Name (e.g. ZIMDEF)"
                  value={c.name}
                  onChange={(e) => updateCert(i, { name: e.target.value })}
                  className="glass-input h-10 rounded-lg px-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Issuer (e.g. Ministry of Labour)"
                  value={c.issuer}
                  onChange={(e) => updateCert(i, { issuer: e.target.value })}
                  className="glass-input h-10 rounded-lg px-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Year"
                  value={c.year}
                  onChange={(e) => updateCert(i, { year: e.target.value })}
                  className="glass-input h-10 rounded-lg px-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <input
                  type="url"
                  placeholder="Verification link (optional)"
                  value={c.url}
                  onChange={(e) => updateCert(i, { url: e.target.value })}
                  className="glass-input h-10 rounded-lg px-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => removeCert(i)}
                  aria-label="Remove certification"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Languages ── */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
          Languages Spoken
        </label>
        <input
          name="languages"
          type="text"
          required
          defaultValue={profile?.languages || 'English'}
          placeholder="e.g. English, Shona, Ndebele"
          className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
        />
      </div>

      <div className="flex justify-end border-t border-black/10 pt-6 dark:border-white/10">
        <Button type="submit" disabled={loading} size="lg">
          {loading ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>
    </form>
  )
}
