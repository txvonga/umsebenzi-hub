import { FadeIn } from '@/components/motion/FadeIn'

export const metadata = { title: 'FAQ | Umsebenzi Hub' }

const FAQS = [
  {
    q: 'How much does it cost to use Umsebenzi Hub?',
    a: 'It is completely free to create an account, post jobs, and apply for jobs. We never charge freelancers a fee to get hired.',
  },
  {
    q: 'What is Umsebenzi Hub used for?',
    a: 'It connects employers, clients and partners across Zimbabwe with freelancers and certified skilled professionals for projects, expertise, consulting services, and remote assistance. Clients and freelancers can work remotely or arrange to meet in person.',
  },
  {
    q: 'Who can see freelancer profiles and job posts?',
    a: 'Job posts are public, so anyone can browse them before logging in. Freelancer profiles are visible to logged-in employers and clients. To apply for a job, you need a freelancer account.',
  },
  {
    q: 'How do I contact a freelancer or client?',
    a: 'Use the in-app messaging on Umsebenzi Hub. Every conversation stays in the platform, so you can keep track of documents, terms, and messages in one place.',
  },
  {
    q: 'How do I apply for a job?',
    a: 'Open the job, click Apply now, write a short cover letter, attach any documents the client has asked for (your CV, certificates, licences) from your document library, and submit. Proposals are stored in your dashboard so you can track statuses.',
  },
  {
    q: 'How do I approve or decline a proposal?',
    a: 'Open the job from your dashboard. Each proposal has an Approve button and a Decline button. Approving notifies the freelancer by email and in-app. Ignoring a proposal means doing nothing — it stays pending until you decide.',
  },
  {
    q: 'How long does it take for my job or profile to go live?',
    a: 'Our admin team reviews all jobs and profiles to ensure they meet our safety guidelines. This usually takes less than 24 hours.',
  },
  {
    q: 'Does Umsebenzi Hub handle payments?',
    a: 'No. We do not process payments or hold funds in escrow. Clients and freelancers agree on rates and payment terms directly between themselves, in USD or ZiG.',
  },
  {
    q: 'How do I get a Verified badge?',
    a: 'Our team manually reviews profiles, IDs, certifications and portfolio links for clients and freelancers who apply. Verified badges help build trust but are not a guarantee of work quality.',
  },
]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-display text-3xl text-gray-900 dark:text-white sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="font-typewriter text-gray-500 dark:text-gray-400">
            Everything you need to know about Umsebenzi Hub.
          </p>
        </div>
      </FadeIn>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <FadeIn key={faq.q} delay={i * 0.04}>
            <div className="glass-strong rounded-2xl p-6 shadow-glass transition-all hover:border-brand/30">
              <h3 className="mb-2 font-display text-lg text-gray-900 dark:text-white">
                {faq.q}
              </h3>
              <p className="font-typewriter text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {faq.a}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  )
}
