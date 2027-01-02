import { Suspense } from 'react'
import Link from 'next/link'
import { getJobs } from '@/lib/data/jobs'
import { getCategories } from '@/lib/data/categories'
import { parseJobFilters, toSearchParams } from '@/lib/search-params'
import { JobCard } from '@/components/JobCard'
import { SearchBar } from '@/components/SearchBar'
import { SortSelect } from '@/components/SortSelect'
import { ActiveFilters } from '@/components/ActiveFilters'
import { JobFilters } from '@/components/JobFilters'
import { Pagination } from '@/components/Pagination'

export const metadata = { title: 'Find Work | Umsebenzi Hub' }

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'budget_desc', label: 'Budget: high to low' },
  { value: 'budget_asc', label: 'Budget: low to high' },
] as const

export default async function JobsPage({
  searchParams,
}: {
  searchParams: {
    q?: string
    category?: string
    mode?: string
    sort?: string
    page?: string
    city?: string
    job_type?: string
    budget_type?: string
  }
}) {
  const filters = parseJobFilters(searchParams)
  const [{ items, total, page, hasMore }, categories] = await Promise.all([
    getJobs(filters),
    getCategories(),
  ])

  const buildHref = (p: number) => `/jobs?${toSearchParams({ ...filters, page: p })}`
  const searchCategories = categories.map(({ slug, name }) => ({ slug, name }))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:text-4xl">
            Find work
          </h1>
          <p className="mt-2 font-typewriter text-sm text-gray-500 sm:text-base dark:text-gray-400">
            {total === 0
              ? 'Fresh opportunities from clients across the country.'
              : `${total} open ${total === 1 ? 'role' : 'roles'} right now`}
          </p>
        </div>
        <SortSelect options={SORT_OPTIONS as unknown as { value: string; label: string }[]} />
      </div>

      <Suspense
        fallback={<div className="glass-strong h-[68px] rounded-2xl shadow-glass" aria-hidden />}
      >
        <SearchBar categories={searchCategories} basePath="/jobs" />
      </Suspense>

      <div className="mt-6">
        <ActiveFilters />
      </div>

      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[240px_1fr] lg:gap-8">
        <JobFilters categories={searchCategories} />

        <div className="min-w-0">
          {items.length === 0 ? (
            <div className="glass-strong rounded-3xl p-8 text-center shadow-glass sm:p-16">
              <p className="font-display text-lg text-gray-900 dark:text-white">
                No jobs match these filters
              </p>
              <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                Try widening your search or clearing filters.
              </p>
              <Link
                href="/jobs"
                className="mt-6 inline-block font-typewriter text-sm font-medium text-brand hover:underline"
              >
                Clear all filters
              </Link>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {items.map((j) => (
                <li key={j.id} className="h-full">
                  <JobCard j={j} />
                </li>
              ))}
            </ul>
          )}
          <Pagination page={page} hasMore={hasMore} buildHref={buildHref} />
        </div>
      </div>
    </div>
  )
}
