import { Suspense } from 'react'
import Link from 'next/link'
import { SearchBar } from '@/components/SearchBar'
import { CategoryCard } from '@/components/CategoryCard'
import { FreelancerCard } from '@/components/FreelancerCard'
import { JobCard } from '@/components/JobCard'
import { Icon } from '@/components/icons'
import { LinkButton } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getCategories } from '@/lib/data/categories'
import { site } from '@/lib/site'
import { getFreelancers } from '@/lib/data/freelancers'
import { getJobs } from '@/lib/data/jobs'

export default async function HomePage() {
  const [freelancersPage, jobsPage, categories] = await Promise.all([
    getFreelancers({ sort: 'newest' }),
    getJobs({ sort: 'newest' }),
    getCategories(),
  ])

  const featuredFreelancers = freelancersPage.items.slice(0, 6)
  const latestJobs = jobsPage.items.slice(0, 4)
  const searchCategories = categories.map(({ slug, name }) => ({ slug, name }))

  return (
    <>
      <section className="relative overflow-hidden border-b border-gray-200/60 bg-glow-gradient transition-colors duration-300 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mx-auto border border-white/60 bg-white/60 text-gray-800 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
              <Icon name="sparkles" size={12} className="text-brand" />
              {site.tagline}
            </Badge>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
              Zimbabwean talent, <br className="hidden sm:block" />
              <span className="text-brand">ready for work</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-gray-600 dark:text-gray-400 sm:text-xl">
              Umsebenzi Hub connects skilled Zimbabweans from Harare to Victoria Falls with clients
              who need reliable work done. Hire through WhatsApp in minutes. No fees to get hired.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <Suspense
              fallback={<div className="glass-strong h-[68px] rounded-2xl shadow-glass" aria-hidden />}
            >
              <SearchBar categories={searchCategories} />
            </Suspense>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>Popular:</span>
              {['Web developer', 'Logo design', 'Virtual assistant', 'Copywriting'].map((k) => (
                <Link
                  key={k}
                  href={`/freelancers?q=${encodeURIComponent(k)}`}
                  className="glass rounded-full px-3 py-1.5 transition hover:border-brand/50 hover:text-brand dark:hover:border-brand/50 dark:hover:text-white"
                >
                  {k}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="categories-heading" className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Browse by category
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Find the right skill for the job in one tap.
            </p>
          </div>
          <LinkButton href="/freelancers" variant="ghost" size="sm" className="text-brand hover:bg-brand/10">
            View all <Icon name="arrow-right" size={16} />
          </LinkButton>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <CategoryCard c={c} />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="border-y border-gray-200/60 bg-gray-50/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/5 dark:bg-white/[0.01]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured-heading" className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                Featured freelancers
              </h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Verified, ready-to-work talent from across Zimbabwe.
              </p>
            </div>
            <LinkButton href="/freelancers" variant="ghost" size="sm" className="text-brand hover:bg-brand/10">
              See all talent <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>

          {featuredFreelancers.length === 0 ? (
            <div className="glass-strong mt-8 rounded-2xl p-12 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                No freelancers available yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredFreelancers.map((f) => (
                <FreelancerCard key={f.id} f={f} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="jobs-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="jobs-heading" className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Latest jobs
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Fresh opportunities from clients across the country.
            </p>
          </div>
          <LinkButton href="/jobs" variant="ghost" size="sm" className="text-brand hover:bg-brand/10">
            See all jobs <Icon name="arrow-right" size={16} />
          </LinkButton>
        </div>

        {latestJobs.length === 0 ? (
          <div className="glass-strong mt-8 rounded-2xl p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400">No jobs available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {latestJobs.map((j) => (
              <JobCard key={j.id} j={j} />
            ))}
          </div>
        )}
      </section>

      <section
        aria-labelledby="how-heading"
        className="border-y border-gray-200/60 bg-gray-100/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/5 dark:bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="how-heading" className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              How Umsebenzi Hub works
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Simple for both sides. No fuss, no fees to get hired.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[
              {
                title: 'For freelancers',
                items: [
                  ['Create your profile', 'Add your skills, portfolio and rate in USD or ZiG.'],
                  ['Get verified & approved', 'Our team reviews your profile before anything goes live.'],
                  ['Get hired on WhatsApp', 'Clients contact you directly. Reply quickly, win the work.'],
                ],
              },
              {
                title: 'For clients',
                items: [
                  ['Post a job or search talent', 'Tell us what you need, fixed or hourly, in USD or ZiG.'],
                  ['Review proposals or profiles', 'Shortlist, invite, and message directly on WhatsApp.'],
                  ['Get the work done', 'Deliverables in hand. No middleman, no surprises.'],
                ],
              },
            ].map(({ title, items }) => (
              <div key={title} className="glass-strong rounded-2xl p-8 shadow-glass">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
                <ol className="mt-6 space-y-6">
                  {items.map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 font-bold text-brand">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{t}</p>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="trust-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-strong relative overflow-hidden rounded-3xl border-brand/20 p-8 shadow-glass sm:p-12">
          <div
            aria-hidden
            className="absolute -mr-32 -mt-32 right-0 top-0 h-72 w-72 rounded-full bg-brand/10 blur-3xl transition-colors duration-300 dark:bg-brand/20"
          />

          <div className="relative flex flex-col items-center text-center max-w-3xl mx-auto">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/20 to-brand/5 text-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
              <Icon name="shield" size={28} />
            </span>
            <h2 id="trust-heading" className="mt-6 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Never pay a fee to get a job
            </h2>
            <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
              And never accept payment you cannot confirm. Beware of fake cheques, training or
              registration fees, and any request for crypto or gift cards.
            </p>
          </div>

          <div className="relative mt-12 grid gap-6 sm:grid-cols-3">
            {[
              ['check-badge', 'Verified profiles', 'Our team manually checks IDs and portfolio links before a Verified badge is shown.'],
              ['alert', 'Report a scam', 'Any job or profile can be reported in one tap. Our safety team reviews every report.'],
              ['lock', 'WhatsApp-first', 'No payments or card details are ever collected by us. All work is agreed directly.'],
            ].map(([icon, title, desc]) => (
              <div key={title} className="glass relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_40px_-12px_rgba(229,62,62,0.1)]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-700 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_4px_rgba(0,0,0,0.02)] dark:bg-[#1A1A1A] dark:text-gray-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <Icon name={icon as any} size={22} strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-brand p-8 text-white sm:p-10 shadow-[0_20px_40px_-20px_rgba(229,62,62,0.4)]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <h3 className="relative z-10 text-2xl font-bold sm:text-3xl">Ready to find work?</h3>
            <p className="relative z-10 mt-3 max-w-sm text-sm text-white/90">
              Create your freelancer profile in minutes. It&apos;s free to get hired.
            </p>
            <LinkButton
              href="/signup?role=freelancer"
              variant="dark"
              className="relative z-10 mt-8 border-transparent bg-black hover:bg-black/80 shadow-lg"
            >
              Create your profile <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
          <div className="glass-strong relative overflow-hidden rounded-3xl p-8 text-gray-900 shadow-glass dark:text-white sm:p-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/5 blur-2xl dark:bg-brand/10" />
            <h3 className="relative z-10 text-2xl font-bold sm:text-3xl">Need to hire?</h3>
            <p className="relative z-10 mt-3 max-w-sm text-sm text-gray-600 dark:text-gray-400">
              Post a job or browse vetted freelancers and contact them directly on WhatsApp.
            </p>
            <LinkButton href="/signup?role=client" variant="primary" className="relative z-10 mt-8 shadow-[0_0_20px_rgba(229,62,62,0.2)]">
              Post a job <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  )
}
