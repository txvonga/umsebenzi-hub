import { FadeIn } from '@/components/motion/FadeIn'

export const metadata = { title: 'Privacy Policy | Umsebenzi Hub' }

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-12">
          <h1 className="mb-8 font-display text-3xl text-gray-900 dark:text-white">
            Privacy Policy
          </h1>
          <div className="space-y-8 font-typewriter text-gray-600 dark:text-gray-400">
            <p className="text-sm">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </p>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                1. Information we collect
              </h2>
              <p className="leading-relaxed">
                We collect information you provide directly to us, such as your name, email address,
                WhatsApp number, city, professional details, skills, certifications and portfolio
                links when you create an account or complete a profile.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                2. How we use your information
              </h2>
              <p className="leading-relaxed">
                We use your information to operate the platform, connect freelancers with employers
                and clients, send account and message notifications by email, and maintain the
                security of the platform.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                3. Data Protection Act compliance
              </h2>
              <p className="leading-relaxed">
                We comply with Zimbabwe&apos;s Cyber and Data Protection Act [Chapter 12:07]. We
                implement reasonable security measures to protect your personal data from
                unauthorised access, alteration, or destruction.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                4. Sharing your information
              </h2>
              <p className="leading-relaxed">
                Job posts are public. If you are a freelancer, your profile (name, headline, skills,
                certifications, portfolio items, city and rates) is visible to logged-in employers,
                clients and admins, and is not indexed by search engines. Your WhatsApp number is
                only shared through the WhatsApp click-to-chat feature or when you contact someone
                through our in-app messaging system. We do not sell your personal data to third
                parties.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
                5. Email notifications
              </h2>
              <p className="leading-relaxed">
                We use Resend to deliver transactional emails such as new message alerts, proposal
                notifications and proposal status updates. You can stop receiving these emails by
                not using the messaging or proposal features.
              </p>
            </section>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
