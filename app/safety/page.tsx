import { Icon } from '@/components/icons'
import { LinkButton } from '@/components/ui/Button'

export const metadata = { title: 'Safety Tips | Umsebenzi Hub' }

export default function SafetyPage() {
  const scams = [
    { title: 'Fake Cheques & Overpayments', desc: 'A client sends a cheque for more than the agreed amount and asks you to wire back the difference. The original cheque will bounce weeks later, and you will lose the money you sent back.' },
    { title: 'Advance-Fee "Training" or "Registration"', desc: 'A "client" asks you to pay a fee for training, equipment, or registration before you can start the job. Legitimate employers never charge you to get hired.' },
    { title: 'Crypto and Gift Card Requests', desc: 'Anyone asking to pay you (or asking you to pay them) in Bitcoin, USDT, or gift cards (like Steam or iTunes cards) is almost certainly a scammer. These transactions cannot be reversed.' },
    { title: 'Fake International Clients', desc: 'Be cautious of overseas clients who want to move the conversation off-platform immediately and refuse to do a video call or provide verifiable company details.' },
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
          <Icon name="shield" size={32} />
        </span>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Trust & Safety</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500 dark:text-gray-400">
          Umsebenzi Hub is built on trust. We want everyone to have a safe and successful experience. Please read these rules carefully.
        </p>
      </div>

      <div className="mb-12 rounded-3xl border border-brand/20 bg-brand/5 p-6 sm:p-8 backdrop-blur-sm">
        <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-brand-dark dark:text-brand">
          <Icon name="alert" size={20} />
          Never pay a fee to get a job
        </h2>
        <p className="text-brand-dark/80 dark:text-brand/80">
          And never accept payment you cannot confirm. If anyone asks you for money to secure a job, it is a scam. Report them immediately.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Common Scams to Avoid</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {scams.map((scam, i) => (
            <div key={i} className="glass-strong rounded-2xl p-6 shadow-glass">
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{scam.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{scam.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Have you been targeted?</h3>
        <p className="mx-auto mb-6 max-w-lg text-gray-500 dark:text-gray-400">
          If you encounter a suspicious job or profile, please use the "Report" button on their profile or contact our support team immediately.
        </p>
        <LinkButton href="/contact" variant="secondary">Contact Support</LinkButton>
      </div>
    </div>
  )
}
