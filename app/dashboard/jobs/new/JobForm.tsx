'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createJob } from '@/lib/actions/jobs'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toaster'
import { Icon } from '@/components/icons'

type BudgetType = 'fixed' | 'hourly' | 'daily' | 'monthly'
type RequiredDoc = { label: string; required: boolean }

const DOC_SUGGESTIONS = ['CV / Resume', 'Certificate', 'ID / Licence', 'Portfolio samples']

const BUDGET_LABELS: Record<
  BudgetType,
  {
    min: string
    max: string
    hint: string
    placeholderMin: string
    placeholderMax: string
  }
> = {
  fixed: {
    min: 'Minimum total budget',
    max: 'Maximum total budget',
    hint: 'Total cost for the whole project.',
    placeholderMin: '100',
    placeholderMax: '500',
  },
  hourly: {
    min: 'Minimum hourly rate',
    max: 'Maximum hourly rate',
    hint: 'Rate per hour worked.',
    placeholderMin: '15',
    placeholderMax: '30',
  },
  daily: {
    min: 'Minimum daily rate',
    max: 'Maximum daily rate',
    hint: 'Rate per day worked.',
    placeholderMin: '80',
    placeholderMax: '150',
  },
  monthly: {
    min: 'Minimum monthly rate',
    max: 'Maximum monthly rate',
    hint: 'Monthly retainer or salary.',
    placeholderMin: '600',
    placeholderMax: '1200',
  },
}

export function JobForm({ categories }: { categories: any[] }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [budgetType, setBudgetType] = useState<BudgetType>('fixed')
  const [requiredDocs, setRequiredDocs] = useState<RequiredDoc[]>([])
  const { toast } = useToast()

  const labels = BUDGET_LABELS[budgetType]

  function addDocRow() {
    setRequiredDocs((prev) => [...prev, { label: '', required: true }])
  }
  function addSuggestion(label: string) {
    setRequiredDocs((prev) => {
      if (prev.some((d) => d.label.toLowerCase() === label.toLowerCase())) return prev
      return [...prev, { label, required: true }]
    })
  }
  function updateDoc(i: number, patch: Partial<RequiredDoc>) {
    setRequiredDocs((prev) => prev.map((d, idx) => (idx === i ? { ...d, ...patch } : d)))
  }
  function removeDoc(i: number) {
    setRequiredDocs((prev) => prev.filter((_, idx) => idx !== i))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const min = parseFloat((formData.get('budget_min') as string) || '0')
    const max = parseFloat((formData.get('budget_max') as string) || '0')
    if (min && max && max < min) {
      toast('Maximum budget must be greater than the minimum.', 'error')
      return
    }

    const cleanedDocs = requiredDocs
      .map((d) => ({ label: d.label.trim(), required: d.required }))
      .filter((d) => d.label)
      .slice(0, 10)
    formData.set('required_documents', JSON.stringify(cleanedDocs))

    setLoading(true)
    try {
      await createJob(formData)
      toast('Job posted successfully! It will be reviewed shortly.', 'success')
      router.push('/dashboard/jobs')
    } catch (err: any) {
      toast(err.message || 'Something went wrong', 'error')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong space-y-8 rounded-3xl p-6 shadow-glass sm:p-8">
      {/* ── Basic info ── */}
      <div className="space-y-5">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Job Title
          </label>
          <input
            name="title"
            type="text"
            required
            placeholder="e.g. Build a WordPress site for a restaurant"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            rows={5}
            required
            placeholder="Describe the project, deliverables, required skills and any certification needed..."
            className="glass-input mt-2 w-full rounded-xl p-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* ── Category + job type ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>
          <select
            name="category_id"
            required
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Job Type
          </label>
          <select
            name="job_type"
            required
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="freelance_project">Freelance Project</option>
            <option value="part_time">Part-time</option>
            <option value="full_time">Full-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>
      </div>

      {/* ── Location + work mode ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Work Mode
          </label>
          <select
            name="work_mode"
            required
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          >
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="on_site">On-site</option>
          </select>
        </div>
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            City (optional)
          </label>
          <input
            name="city"
            type="text"
            placeholder="e.g. Harare, Bulawayo"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* ── Payment terms ── */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <h3 className="font-display text-lg text-gray-900 dark:text-white">Payment terms</h3>
        <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          Be clear about how you will pay: hourly, daily, monthly, or a fixed project budget.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-4">
          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              Payment type
            </label>
            <select
              name="budget_type"
              required
              value={budgetType}
              onChange={(e) => setBudgetType(e.target.value as BudgetType)}
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            >
              <option value="fixed">Fixed project</option>
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              {labels.min}
            </label>
            <input
              name="budget_min"
              type="number"
              required
              min="1"
              step="0.01"
              placeholder={labels.placeholderMin}
              className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
              {labels.max}
            </label>
            <input
              name="budget_max"
              type="number"
              required
              min="1"
              step="0.01"
              placeholder={labels.placeholderMax}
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
        <p className="mt-2 font-typewriter text-xs text-gray-500 dark:text-gray-400">
          {labels.hint}
        </p>

        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 font-typewriter text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            name="rate_negotiable"
            value="true"
            className="h-4 w-4 rounded border-black/20 text-brand focus:ring-brand"
          />
          Rate is negotiable
        </label>
      </div>

      {/* ── Payment schedule + duration ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Payment schedule
          </label>
          <textarea
            name="payment_terms"
            rows={2}
            placeholder="e.g. 50% upfront, 50% on delivery. Or: Paid monthly on the 1st."
            className="glass-input mt-2 w-full rounded-xl p-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            How and when you will pay the freelancer.
          </p>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Estimated duration
          </label>
          <input
            name="duration"
            type="text"
            placeholder="e.g. 2 weeks, 3 months, ongoing"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* ── Certification + deadline ── */}
      <div className="grid grid-cols-1 gap-5 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Certification required (optional)
          </label>
          <input
            name="certification_required"
            type="text"
            placeholder="e.g. Class 4 driver's licence, ZIMDEF certificate"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
            A short note shown on the job. For files you need, use the section below.
          </p>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Proposal deadline (optional)
          </label>
          <input
            name="proposal_deadline"
            type="date"
            className="glass-input mt-2 h-11 w-full rounded-xl px-4 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* ── Required documents ── */}
      <div className="border-t border-black/10 pt-6 dark:border-white/10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg text-gray-900 dark:text-white">
              Documents needed to award this gig
            </h3>
            <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
              Freelancers attach these from their document library when they apply. They will see
              which ones you require. Optional to add any.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addDocRow}
            className="shrink-0"
          >
            + Add
          </Button>
        </div>

        {requiredDocs.length === 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="font-typewriter text-xs text-gray-500 dark:text-gray-400">
              Quick add:
            </span>
            {DOC_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addSuggestion(s)}
                className="rounded-md border border-black/10 bg-white/60 px-2.5 py-1 font-typewriter text-xs text-gray-700 transition hover:border-brand/40 hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {requiredDocs.length > 0 && (
          <div className="mt-4 space-y-3">
            {requiredDocs.map((d, i) => (
              <div
                key={i}
                className="glass grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-[1fr_auto_auto]"
              >
                <input
                  type="text"
                  value={d.label}
                  onChange={(e) => updateDoc(i, { label: e.target.value })}
                  placeholder="e.g. Electrician certificate, CV, Class 4 licence"
                  className="glass-input h-11 rounded-lg px-3 font-typewriter text-sm text-gray-900 focus:outline-none dark:text-white"
                />
                <label className="inline-flex cursor-pointer items-center gap-2 font-typewriter text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={d.required}
                    onChange={(e) => updateDoc(i, { required: e.target.checked })}
                    className="h-4 w-4 accent-brand"
                  />
                  Must provide
                </label>
                <button
                  type="button"
                  onClick={() => removeDoc(i)}
                  aria-label="Remove document requirement"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end border-t border-black/10 pt-6 dark:border-white/10">
        <Button type="submit" disabled={loading} size="lg">
          {loading ? 'Posting...' : 'Post Job'}
        </Button>
      </div>
    </form>
  )
}
