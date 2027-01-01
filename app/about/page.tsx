import type { Metadata } from 'next'
import { Icon } from '@/components/icons'
import { LinkButton } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FadeIn } from '@/components/motion/FadeIn'
import { HoverCard } from '@/components/motion/HoverCard'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About — Umsebenzi Hub',
  description:
    'Umsebenzi Hub connects employers, clients and partners across Zimbabwe with freelancers and certified skilled professionals for projects, expertise, consulting and remote assistance.',
}

const FOR_WHOM = [
  {
    icon: 'search' as const,
    title: 'Employers, clients & partners',
    body: 'Find freelancers and certified skilled professionals for a project, specialist expertise, consulting or ongoing support — wherever you are in Zimbabwe.',
  },
  {
    icon: 'check-badge' as const,
    title: 'Freelancers & certified professionals',
    body: 'Showcase your skills, certifications, portfolio and rates so clients nationwide can discover you for projects, consulting and remote assistance.',
  },
  {
    icon: 'message-square' as const,
    title: 'Remote assistance & in-person work',
    body: 'Get assisted remotely by skilled people when you cannot meet, or arrange to meet in person to work on projects and client work together.',
  },
]

const FEATURES = [
  {
    title: 'Projects & deliverables',
    body: 'Post a defined project or find a freelancer to deliver specific work — fixed scope or ongoing.',
  },
  {
    title: 'Expertise & consulting',
    body: 'Connect with skilled professionals for advice, consulting, specialist input or short-term expertise.',
  },
  {
    title: 'Certified & verified skills',
    body: 'Profiles are reviewed before going live, including IDs, certifications and portfolio links where provided.',
  },
  {
    title: 'Remote assistance',
    body: 'Need help from a distance? Message in-app or on WhatsApp and get assisted remotely by skilled people.',
  },
  {
    title: 'Meet in person if needed',
    body: 'Clients and freelancers can arrange to meet to work on projects or client work when that suits both sides.',
  },
  {
    title: 'Direct contact, no middleman',
    body: 'Agree terms directly in USD or ZiG. We never charge anyone a fee to get hired.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ───────────────── HERO ───────────────── */}
      <section className="relative overflow-hidden border-b-2 border-black/10 bg-glow-gradient transition-colors duration-300 dark:border-white/10">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8">
          <FadeIn>
            <Badge className="mx-auto border-2 border-black/20 bg-white/70 font-typewriter text-[11px] uppercase tracking-[0.12em] text-black/80 shadow-[3px_3px_0_0_rgba(0,0,0,0.1)] backdrop-blur-xl dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:shadow-[3px_3px_0_0_rgba(255,255,255,0.1)]">
              <Icon name="sparkles" size={12} className="text-brand" />
              {site.tagline}
            </Badge>
          </FadeIn>

          <FadeIn delay={0.06}>
            <h1 className="mt-6 text-balance font-display text-4xl leading-[1.05] tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              About Umsebenzi Hub
            </h1>
          </FadeIn>

          <FadeIn delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty font-typewriter text-base text-gray-600 dark:text-gray-400 sm:text-lg">
              Umsebenzi Hub is a Zimbabwean marketplace connecting employers, clients and partners
              with freelancers and certified skilled professionals — for projects, expertise,
              consulting services and remote assistance, nationwide.
            </p>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <LinkButton href="/freelancers" variant="primary" size="lg">
                Find talent <Icon name="arrow-right" size={16} />
              </LinkButton>
              <LinkButton href="/jobs" variant="secondary" size="lg">
                Find work <Icon name="arrow-right" size={16} />
              </LinkButton>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ───────────────── MISSION ───────────────── */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl">
            Basa. Umsebenzi. Work.
          </h2>
          <div className="mt-6 space-y-4 font-typewriter text-base leading-relaxed text-gray-600 dark:text-gray-400">
            <p>
              Our mission is simple: help skilled Zimbabweans get discovered and hired across all
              areas of Zimbabwe, while giving local businesses, NGOs, startups, partners and
              international companies an easy, trusted way to find reliable talent.
            </p>
            <p>
              Umsebenzi Hub is mainly for connecting an employer, partner or client with a
              freelancer or skilled person with the required certification for a project, expertise
              or consulting service — and for anyone who needs to get assisted remotely by skilled
              people. Clients, partners and freelancers can work remotely or arrange to meet to
              work on projects and client work together.
            </p>
            <p>
              We believe in simple language, fair dealing and honest work. Every profile and job is
              reviewed before it goes live. Every contact happens on WhatsApp or via our platform.
              And we will never charge anyone a fee to get hired.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ───────────────── WHO IT IS FOR ───────────────── */}
      <section className="border-y-2 border-black/10 bg-gray-50/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block border-2 border-black/15 bg-white/70 px-3 py-1 font-typewriter text-[11px] uppercase tracking-[0.12em] text-brand dark:border-white/15 dark:bg-white/[0.05]">
                Who it is for
              </span>
              <h2 className="mt-4 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl">
                Built for clients, partners and skilled people
              </h2>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FOR_WHOM.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08} className="h-full">
                <HoverCard className="h-full">
                  <div className="glass-strong flex h-full flex-col rounded-2xl p-6 shadow-glass">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black/10 bg-white text-brand dark:border-white/10 dark:bg-[#1A1A1A]">
                      <Icon name={item.icon} size={22} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-4 font-display text-lg text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-typewriter text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {item.body}
                    </p>
                  </div>
                </HoverCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── FEATURES ───────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block border-2 border-black/15 bg-white/70 px-3 py-1 font-typewriter text-[11px] uppercase tracking-[0.12em] text-brand dark:border-white/15 dark:bg-white/[0.05]">
              What you can use it for
            </span>
            <h2 className="mt-4 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl">
              Projects, consulting, remote assistance and in-person work
            </h2>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.04} className="h-full">
              <HoverCard className="h-full">
                <div className="glass flex h-full flex-col rounded-2xl p-5">
                  <h3 className="font-display text-base text-gray-900 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 font-typewriter text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {f.body}
                  </p>
                </div>
              </HoverCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ───────────────── TRUST ───────────────── */}
      <section className="border-y-2 border-black/10 bg-gray-100/60 backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.015]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="glass-strong relative overflow-hidden rounded-3xl border-2 border-brand/30 p-8 shadow-glass sm:p-10">
              <div className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_0_#9B2C2C,0_8px_16px_-6px_rgba(229,62,62,0.45)]">
                  <Icon name="shield" size={28} />
                </span>
                <h2 className="mt-6 font-display text-2xl text-gray-900 dark:text-white sm:text-3xl">
                  Never pay a fee to get a job
                </h2>
                <p className="mt-3 max-w-2xl font-typewriter text-base text-gray-600 dark:text-gray-400">
                  And never accept payment you cannot confirm. Beware of fake cheques, training or
                  registration fees, and any request for crypto or gift cards. All work is agreed
                  directly between the client and the freelancer — remotely or in person.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ───────────────── CTA ───────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.05} className="h-full">
            <HoverCard className="h-full">
              <div className="relative h-full overflow-hidden rounded-3xl border-2 border-[#9B2C2C]/70 bg-brand p-8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_0_#9B2C2C,0_20px_40px_-20px_rgba(229,62,62,0.5)] sm:p-10">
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
