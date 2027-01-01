import { Suspense } from 'react'
import Link from 'next/link'
import { SearchBar } from '@/components/SearchBar'
import { CategoryCard } from '@/components/CategoryCard'
import { FreelancerCard } from '@/components/FreelancerCard'
import { JobCard } from '@/components/JobCard'
import { Icon } from '@/components/icons'
import { LinkButton } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FadeIn } from '@/components/motion/FadeIn'
import { HoverCard } from '@/components/motion/HoverCard'
import {
  HeroRemoteWorkPhoto,
  RemoteGlobePhoto,
  WhatsAppChatPhoto,
  FlexiblePayPhoto,
  FreelancerWorkflowPhoto,
  ClientWorkflowPhoto,
} from '@/components/illustrations/RemoteWorkPhotos'
import { getCategories } from '@/lib/data/categories'
import { getViewer } from '@/lib/access'
import { site } from '@/lib/site'
import { getFreelancers } from '@/lib/data/freelancers'
import { getJobs } from '@/lib/data/jobs'

export default async function HomePage() {
  const viewer = await getViewer()
  const isClient = viewer?.role === 'client' || viewer?.role === 'admin'

  const [jobsPage, categories, freelancersPage] = await Promise.all([
    getJobs({ sort: 'newest' }),
    getCategories(),
    isClient ? getFreelancers({ sort: 'newest' }) : Promise.resolve({ items: [] }),
  ])

  const featuredFreelancers = freelancersPage.items.slice(0, 6)
  const latestJobs = jobsPage.items.slice(0, 4)
  const searchCategories = categories.map(({ slug, name }) => ({ slug, name }))

  const searchBase = isClient ? '/freelancers' : '/jobs'

  return (
    <>
      {/* ───────────────── HERO ───────────────── */}
      <section className="relative overflow-hidden border-b-2 border-black/10 bg-glow-gradient transition-colors duration-300 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left: copy */}
            <div className="text-center lg:text-left">
              <FadeIn>
                <Badge className="mx-auto border-2 border-black/20 bg-white/70 font-typewriter text-[11px] uppercase tracking-[0.12em] text-black/80 shadow-[3px_3px_0_0_rgba(0,0,0,0.1)] backdrop-blur-xl dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:shadow-[3px_3px_0_0_rgba(255,255,255,0.1)] lg:mx-0">
                  <Icon name="sparkles" size={12} className="text-brand" />
                  {site.tagline}
                </Badge>
              </FadeIn>

              <FadeIn delay={0.06}>
                <h1 className="mt-6 text-balance font-display text-4xl leading-[1.05] tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                  Zimbabwean talent, <br className="hidden sm:block" />
                  <span className="text-brand">ready for work</span>.
                </h1>
              </FadeIn>

              <FadeIn delay={0.12}>
                <p className="mx-auto mt-6 max-w-2xl text-pretty font-typewriter text-base text-gray-600 dark:text-gray-400 sm:text-lg lg:mx-0">
                  Umsebenzi Hub connects employers, clients and partners nationwide with freelancers
                  and certified skilled professionals — for projects, expertise, consulting and
                  remote assistance. Work remotely through WhatsApp or in-app chat, or arrange to
                  meet in person. No fees to get hired.
                </p>
              </FadeIn>

              <FadeIn delay={0.18}>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-typewriter text-xs text-gray-500 dark:text-gray-400 lg:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Projects & consulting
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Remote assistance
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    Remote or meet in person
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* Right: real photo */}
            <FadeIn delay={0.14} className="mx-auto w-full max-w-md lg:max-w-none">
              <HeroRemoteWorkPhoto priority />
            </FadeIn>
          </div>

          {/* Search bar full-width below hero */}
          <FadeIn delay={0.22} className="mx-auto mt-12 max-w-4xl">
            <Suspense
              fallback={
                <div className="glass-strong h-[68px] rounded-2xl shadow-glass" aria-hidden />
              }
            >
              <SearchBar categories={searchCategories} basePath={searchBase} />
            </Suspense>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-typewriter text-xs text-gray-500 dark:text-gray-400">
              <span>{isClient ? 'Popular:' : 'Popular work:'}</span>
              {['Web developer', 'Logo design', 'Virtual assistant', 'Copywriting'].map((k) => (
                <Link
                  key={k}
                  href={`${searchBase}?q=${encodeURIComponent(k)}`}
                  className="rounded-md border border-black/10 bg-white/60 px-3 py-1.5 font-typewriter text-xs text-neutral-600 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white hover:text-brand hover:shadow-[0_2px_8px_-2px_rgba(229,62,62,0.2)] dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:border-brand/50 dark:hover:text-white"
                >
                  {k}
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ───────────────── REMOTE WORK VISUAL SHOWCASE ───────────────── */}
      <section
        aria-labelledby="remote-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block border-2 border-black/15 bg-white/70 px-3 py-1 font-typewriter text-[11px] uppercase tracking-[0.12em] text-brand dark:border-white/15 dark:bg-white/[0.05]">
              Built for projects, consulting & remote assistance
            </span>
            <h2
              id="remote-heading"
              className="mt-4 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
            >
              Work from anywhere in Zimbabwe
            </h2>
            <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
              Whether you need a certified professional for a project, expert consulting, or remote
              assistance from a skilled person — connect nationwide and arrange to work remotely or
              meet in person.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              photo: <RemoteGlobePhoto className="mb-4" />,
              title: 'Projects, expertise & consulting',
              desc: 'Find freelancers and certified skilled professionals for short projects, ongoing expertise, consulting or specialist tasks — across all areas of Zimbabwe.',
            },
            {
              photo: <WhatsAppChatPhoto className="mb-4" />,
              title: 'Remote assistance & direct chat',
              desc: 'Need help remotely? Message in-app or on WhatsApp and get assisted by skilled people wherever you are, with no middleman.',
            },
            {
              photo: <FlexiblePayPhoto className="mb-4" />,
              title: 'Remote or meet in person',
              desc: 'Clients and freelancers can arrange to meet to work on projects and client work, or work remotely. Agree rates in USD or ZiG directly.',
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08} className="h-full">
              <HoverCard className="h-full">
                <div className="glass-strong flex h-full flex-col rounded-2xl p-6 shadow-glass">
                  {item.photo}
                  <h3 className="mt-4 font-display text-lg text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-typewriter text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </HoverCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ───────────────── CATEGORIES (clients only) ───────────────── */}
      {isClient && (
        <section
          aria-labelledby="categories-heading"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="categories-heading"
                  className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
                >
                  Browse by category
                </h2>
                <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  Find the right skill for the job in one tap.
                </p>
              </div>
              <LinkButton href="/freelancers" variant="ghost" size="sm" className="text-brand">
                View all <Icon name="arrow-right" size={16} />
              </LinkButton>
            </div>
          </FadeIn>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <li key={c.slug} className="h-full">
                <FadeIn delay={i * 0.04} className="h-full">
                  <HoverCard className="h-full">
                    <CategoryCard c={c} />
                  </HoverCard>
                </FadeIn>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ───────────────── FEATURED FREELANCERS (clients only) ───────────────── */}
      <section
        aria-labelledby="featured-heading"
        className="border-y-2 border-black/10 bg-gray-50/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.01]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          {isClient ? (
            <>
              <FadeIn>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2
                      id="featured-heading"
                      className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
                    >
                      Featured freelancers
                    </h2>
                    <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                      Verified, ready-to-work talent from across Zimbabwe.
                    </p>
                  </div>
                  <LinkButton href="/freelancers" variant="ghost" size="sm" className="text-brand">
                    See all talent <Icon name="arrow-right" size={16} />
                  </LinkButton>
                </div>
              </FadeIn>

              {featuredFreelancers.length === 0 ? (
                <FadeIn>
                  <div className="glass-strong mt-8 rounded-2xl p-12 text-center">
                    <p className="font-typewriter text-gray-500 dark:text-gray-400">
                      No freelancers available yet. Check back soon!
                    </p>
                  </div>
                </FadeIn>
              ) : (
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {featuredFreelancers.map((f, i) => (
                    <FadeIn key={f.id} delay={i * 0.05} className="h-full">
                      <HoverCard className="h-full">
                        <FreelancerCard f={f} />
                      </HoverCard>
                    </FadeIn>
                  ))}
                </div>
              )}
            </>
          ) : (
            <FadeIn>
              <div className="glass-strong relative mx-auto max-w-3xl overflow-hidden rounded-3xl border-2 border-brand/30 p-8 text-center shadow-glass sm:p-12">
                <span className="inline-block border-2 border-black/15 bg-white/70 px-3 py-1 font-typewriter text-[11px] uppercase tracking-[0.12em] text-brand dark:border-white/15 dark:bg-white/[0.05]">
                  For employers & clients
                </span>
                <h2
                  id="featured-heading"
                  className="mt-4 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
                >
                  Looking to hire? Browse verified talent
                </h2>
                <p className="mx-auto mt-3 max-w-lg font-typewriter text-sm text-gray-600 dark:text-gray-400">
                  Freelancer profiles are visible to employers and clients. Create a client account
                  to search our directory of certified professionals, review portfolios, and reach
                  out directly.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <LinkButton href="/signup?role=client" variant="primary" size="lg">
                    Sign up as a client <Icon name="arrow-right" size={16} />
                  </LinkButton>
                  <LinkButton href="/login" variant="ghost" size="lg">
                    Log in
                  </LinkButton>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* ───────────────── LATEST JOBS (public) ───────────────── */}
      <section
        aria-labelledby="jobs-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="jobs-heading"
                className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
              >
                Latest jobs
              </h2>
              <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                Fresh opportunities from clients across the country — open to everyone.
              </p>
            </div>
            <LinkButton href="/jobs" variant="ghost" size="sm" className="text-brand">
              See all jobs <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
        </FadeIn>

        {latestJobs.length === 0 ? (
          <FadeIn>
            <div className="glass-strong mt-8 rounded-2xl p-12 text-center">
              <p className="font-typewriter text-gray-500 dark:text-gray-400">
                No jobs available yet. Check back soon!
              </p>
            </div>
          </FadeIn>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {latestJobs.map((j, i) => (
              <FadeIn key={j.id} delay={i * 0.05} className="h-full">
                <HoverCard className="h-full">
                  <JobCard j={j} />
                </HoverCard>
              </FadeIn>
            ))}
          </div>
        )}
      </section>

      {/* ───────────────── HOW IT WORKS ───────────────── */}
      <section
        aria-labelledby="how-heading"
        className="border-y-2 border-black/10 bg-gray-100/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="how-heading"
                className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
              >
                How Umsebenzi Hub works
              </h2>
              <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                Simple for both sides. Remote or in person. No fuss, no fees to get hired.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[
              {
                title: 'For freelancers',
                photo: <FreelancerWorkflowPhoto className="mb-6" />,
                items: [
                  [
                    'Create your profile',
                    'Add your skills, certifications, portfolio and rate in USD or ZiG.',
                  ],
                  [
                    'Get verified & approved',
                    'Our team reviews your profile, certifications and portfolio before anything goes live.',
                  ],
                  [
                    'Get hired remotely or in person',
                    'Clients contact you directly. Assist remotely, consult, or arrange to meet and work on their project.',
                  ],
                ],
              },
              {
                title: 'For clients',
                photo: <ClientWorkflowPhoto className="mb-6" />,
                items: [
                  [
                    'Post a project or search talent',
                    'Tell us what you need: a project, expertise, consulting or remote assistance, fixed or hourly, in USD or ZiG.',
                  ],
                  [
                    'Review proposals or profiles',
                    'Shortlist certified freelancers, invite, and message directly in-app or on WhatsApp.',
                  ],
                  [
                    'Get the work done',
                    'Work remotely or arrange to meet in person. Deliverables in hand. No middleman, no surprises.',
                  ],
                ],
              },
            ].map(({ title, photo, items }, idx) => (
              <FadeIn key={title} delay={idx * 0.08} className="h-full">
                <HoverCard className="h-full">
                  <div className="glass-strong h-full rounded-2xl p-8 shadow-glass">
                    {photo}
                    <h3 className="font-display text-lg text-gray-900 dark:text-white">
                      {title}
                    </h3>
                    <ol className="mt-6 space-y-6">
                      {items.map(([t, d], i) => (
                        <li key={t} className="flex gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-display text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_0_#9B2C2C]">
                            {i + 1}
                          </span>
                          <div>
                            <p className="font-display font-medium text-gray-900 dark:text-white">
                              {t}
                            </p>
                            <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                              {d}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </HoverCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── TRUST / SAFETY ───────────────── */}
      <section
        aria-labelledby="trust-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <FadeIn>
          <div className="glass-strong relative overflow-hidden rounded-3xl border-2 border-brand/30 p-8 shadow-glass sm:p-12">
            <div
              aria-hidden
              className="absolute -mr-32 -mt-32 right-0 top-0 h-72 w-72 rounded-full bg-brand/10 blur-3xl transition-colors duration-300 dark:bg-brand/20"
            />

            <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_0_#9B2C2C,0_8px_16px_-6px_rgba(229,62,62,0.45)]">
                <Icon name="shield" size={28} />
              </span>
              <h2
                id="trust-heading"
                className="mt-6 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl"
              >
                Never pay a fee to get a job
              </h2>
              <p className="mt-3 font-typewriter text-base text-gray-600 dark:text-gray-400">
                And never accept payment you cannot confirm. Beware of fake cheques, training or
                registration fees, and any request for crypto or gift cards. All work is agreed
                directly — remotely or in person.
              </p>
            </div>

            <div className="relative mt-12 grid gap-6 sm:grid-cols-3">
              {[
                [
                  'check-badge',
                  'Verified profiles',
                  'Our team manually checks IDs, certifications and portfolio links before a Verified badge is shown.',
                ],
                [
                  'alert',
                  'Report a scam',
                  'Any job or profile can be reported in one tap. Our safety team reviews every report.',
                ],
                [
                  'lock',
                  'WhatsApp-first & in-app chat',
                  'No payments or card details are ever collected by us. All work is agreed directly between client and freelancer.',
                ],
              ].map(([icon, title, desc], i) => (
                <FadeIn key={title} delay={i * 0.06} className="h-full">
                  <div className="glass relative h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_10px_30px_-10px_rgba(229,62,62,0.25)]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black/10 bg-white text-gray-700 dark:border-white/10 dark:bg-[#1A1A1A] dark:text-gray-300">
                      <Icon name={icon as any} size={22} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-5 font-display text-base text-gray-900 dark:text-white">
                      {title}
                    </h3>
                    <p className="mt-2 font-typewriter text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ───────────────── FINAL CTA ───────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.05} className="h-full">
            <HoverCard className="h-full">
              <div className="relative h-full overflow-hidden rounded-3xl border-2 border-[#9B2C2C]/70 bg-brand p-8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_0_#9B2C2C,0_20px_40px_-20px_rgba(229,62,62,0.5)] sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <h3 className="relative z-10 font-display text-2xl sm:text-3xl">
                  Ready to offer your skills?
                </h3>
                <p className="relative z-10 mt-3 max-w-sm font-typewriter text-sm text-white/90">
                  Create your freelancer profile in minutes — projects, consulting or remote
                  assistance. It&apos;s free to get hired.
                </p>
                <LinkButton
                  href="/signup?role=freelancer"
                  variant="dark"
                  className="relative z-10 mt-8"
                >
                  Create your profile <Icon name="arrow-right" size={16} />
                </LinkButton>
              </div>
            </HoverCard>
          </FadeIn>

          <FadeIn delay={0.1} className="h-full">
            <HoverCard className="h-full">
              <div className="glass-strong relative h-full overflow-hidden rounded-3xl border-2 border-black/10 p-8 text-gray-900 shadow-glass dark:border-white/10 dark:text-white sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/5 blur-2xl dark:bg-brand/10" />
                <h3 className="relative z-10 font-display text-2xl sm:text-3xl">
                  Need to hire or get remote assistance?
                </h3>
                <p className="relative z-10 mt-3 max-w-sm font-typewriter text-sm text-gray-600 dark:text-gray-400">
                  Post a project, find a certified professional, or arrange remote assistance —
                  and meet in person if needed.
                </p>
                <LinkButton
                  href="/signup?role=client"
                  variant="primary"
                  className="relative z-10 mt-8"
                >
                  Post a job <Icon name="arrow-right" size={16} />
                </LinkButton>
              </div>
            </HoverCard>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
