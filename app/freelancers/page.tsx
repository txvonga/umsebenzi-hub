import { Suspense } from 'react'
import Link from 'next/link'
import { getFreelancers } from '@/lib/data/freelancers'
import { getCategories } from '@/lib/data/categories'
import { parseFreelancerFilters, toSearchParams } from '@/lib/search-params'
import { FreelancerCard } from '@/components/FreelancerCard'
import { SearchBar } from '@/components/SearchBar'
import { SortSelect } from '@/components/SortSelect'
import { ActiveFilters } from '@/components/ActiveFilters'
import { FreelancerFilters } from '@/components/FreelancerFilters'
import { Pagination } from '@/components/Pagination'
import { requireClientAccess } from '@/lib/access'

export const metadata = { title: 'Find Talent | Umsebenzi Hub' }

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Rate: low to high' },
  { value: 'price_desc', label: 'Rate: high to low' },
] as const

export default async function FreelancersPage({
  searchParams,
}: {
  searchParams: {
    q?: string
    category?: string
    mode?: string
    sort?: string
    page?: string
    city?: string
    availability?: string
    skills?: string
    work_mode?: string
  }
}) {
  await requireClientAccess('/freelancers')

  const filters = parseFreelancerFilters(searchParams)
  const [{ items, total, page, hasMore }, categories] = await Promise.all([
    getFreelancers(filters),
    getCategories(),
  ])

  const buildHref = (p: number) => `/freelancers?${toSearchParams({ ...filters, page: p })}`
  const searchCategories = categories.map(({ slug, name }) => ({ slug, name }))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:text-4xl">
            Find talent
          </h1>
          <p className="mt-2 font-typewriter text-sm text-gray-500 sm:text-base dark:text-gray-400">
            {total === 0
              ? 'Browse vetted freelancers across Zimbabwe.'
              : `${total} ${total === 1 ? 'freelancer' : 'freelancers'} ready to work`}
          </p>
        </div>
        <SortSelect options={SORT_OPTIONS as unknown as { value: string; label: string }[]} />
      </div>

      <Suspense
        fallback={<div className="glass-strong h-[68px] rounded-2xl shadow-glass" aria-hidden />}
      >
        <SearchBar categories={searchCategories} basePath="/freelancers" />
      </Suspense>

      <div className="mt-6">
        <ActiveFilters />
      </div>

      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[240px_1fr] lg:gap-8">
        <FreelancerFilters categories={searchCategories} />

        <div className="min-w-0">
          {items.length === 0 ? (
            <div className="glass-strong rounded-3xl p-8 text-center shadow-glass sm:p-16">
              <p className="font-display text-lg text-gray-900 dark:text-white">
                No freelancers match these filters
              </p>
              <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                Try widening your search or clearing filters.
              </p>
              <Link
                href="/freelancers"
                className="mt-6 inline-block font-typewriter text-sm font-medium text-brand hover:underline"
              >
                Clear all filters
              </Link>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((f) => (
                <li key={f.id} className="h-full">
                  <FreelancerCard f={f} />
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
