import { FadeIn } from '@/components/motion/FadeIn'

export const metadata = { title: 'Terms of Service | Umsebenzi Hub' }

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-12">
          <h1 className="mb-8 font-display text-3xl text-gray-900 dark:text-white">
            Terms of Service
          </h1>
          <div className="space-y-8 font-typewriter text-gray-600 dark:text-gray-400">
            <p className="text-sm">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </p>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                1. Acceptance of terms
              </h2>
              <p className="leading-relaxed">
                By creating an account on Umsebenzi Hub, you agree to these terms. If you do not
                agree, please do not use the platform.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                2. User conduct
              </h2>
              <p className="leading-relaxed">
                You agree not to post fraudulent jobs, request advance fees from freelancers, or
                use the platform for illegal activities. We reserve the right to suspend any account
                violating these rules.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                3. Independent contractors
              </h2>
              <p className="leading-relaxed">
                Freelancers are independent contractors, not employees of Umsebenzi Hub. We do not
                guarantee payment for work completed and are not responsible for disputes between
                clients and freelancers.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                4. No payments or escrow
              </h2>
              <p className="leading-relaxed">
                Umsebenzi Hub currently does not handle payments. All payment arrangements are made
                directly between the client and freelancer. We do not offer escrow protection at
                this time.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                5. Listings and visibility
              </h2>
              <p className="leading-relaxed">
                Job posts are public and visible before login. Freelancer profiles are visible to
                logged-in employers, clients and admins. Applying for a job requires a freelancer
                account.
              </p>
            </section>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
