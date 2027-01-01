import { Icon } from '@/components/icons'
import { LinkButton } from '@/components/ui/Button'
import { FadeIn } from '@/components/motion/FadeIn'
import { HoverCard } from '@/components/motion/HoverCard'

export const metadata = { title: 'Safety Tips | Umsebenzi Hub' }

const SCAMS = [
  {
    title: 'Fake cheques and overpayments',
    desc: 'A client sends a cheque for more than the agreed amount and asks you to wire back the difference. The original cheque will bounce weeks later, and you will lose the money you sent back.',
  },
  {
    title: 'Advance-fee training or registration',
    desc: 'A client asks you to pay a fee for training, equipment, or registration before you can start the job. Legitimate employers never charge you to get hired.',
  },
  {
    title: 'Crypto and gift card requests',
    desc: 'Anyone asking to pay you (or asking you to pay them) in Bitcoin, USDT, or gift cards (like Steam or iTunes cards) is almost certainly a scammer. These transactions cannot be reversed.',
  },
  {
    title: 'Fake international clients',
    desc: 'Be cautious of overseas clients who want to move the conversation off-platform immediately and refuse to do a video call or provide verifiable company details.',
  },
]

export default function SafetyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="mb-12 text-center">
          <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon name="shield" size={32} />
          </span>
          <h1 className="font-display text-3xl text-gray-900 dark:text-white sm:text-4xl">
            Trust and safety
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-typewriter text-lg text-gray-500 dark:text-gray-400">
            Umsebenzi Hub is built on trust. We want everyone to have a safe and successful
            experience. Please read these rules carefully.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mb-12 rounded-3xl border border-brand/20 bg-brand/5 p-6 backdrop-blur-sm sm:p-8">
          <h2 className="mb-2 flex items-center gap-2 font-display text-xl text-brand-700 dark:text-brand">
            <Icon name="alert" size={20} />
            Never pay a fee to get a job
          </h2>
          <p className="font-typewriter text-brand-700/80 dark:text-brand/80">
            And never accept payment you cannot confirm. If anyone asks you for money to secure a
            job, it is a scam. Report them immediately.
          </p>
        </div>
      </FadeIn>

      <div className="space-y-6">
        <FadeIn>
          <h2 className="font-display text-2xl text-gray-900 dark:text-white">
            Common scams to avoid
          </h2>
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2">
          {SCAMS.map((scam, i) => (
            <FadeIn key={scam.title} delay={i * 0.06} className="h-full">
              <HoverCard className="h-full">
                <div className="glass-strong h-full rounded-2xl p-6 shadow-glass">
                  <h3 className="mb-2 font-display text-lg text-gray-900 dark:text-white">
                    {scam.title}
                  </h3>
                  <p className="font-typewriter text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {scam.desc}
                  </p>
                </div>
              </HoverCard>
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn delay={0.1}>
        <div className="mt-12 text-center">
          <h3 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
            Have you been targeted?
          </h3>
          <p className="mx-auto mb-6 max-w-lg font-typewriter text-gray-500 dark:text-gray-400">
            If you encounter a suspicious job or profile, use the Report button on their profile or
            contact our support team immediately.
          </p>
          <LinkButton href="/contact" variant="secondary">
            Contact support
          </LinkButton>
        </div>
      </FadeIn>
    </div>
  )
}
