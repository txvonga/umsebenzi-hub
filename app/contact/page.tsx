import { site } from '@/lib/site'
import { Icon } from '@/components/icons'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata = { title: 'Contact | Umsebenzi Hub' }

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-10">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon name="mail" size={28} />
          </div>
          <h1 className="font-display text-3xl text-gray-900 dark:text-white">Contact us</h1>
          <p className="mt-4 font-typewriter text-gray-600 dark:text-gray-300">
            We&apos;re a small team. Email is the fastest way to reach us and we usually reply
            within a day.
          </p>

          <ul className="mt-8 space-y-4 font-typewriter text-sm">
            <li className="flex flex-col gap-1">
              <span className="font-medium text-gray-900 dark:text-white">General enquiries:</span>
              <a href={`mailto:${site.supportEmail}`} className="text-brand hover:underline">
                {site.supportEmail}
              </a>
            </li>
            <li className="flex flex-col gap-1">
              <span className="font-medium text-gray-900 dark:text-white">
                Report a scam or safety issue:
              </span>
              <a
                href={`mailto:${site.supportEmail}?subject=Safety report`}
                className="text-brand hover:underline"
              >
                {site.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </FadeIn>
    </div>
  )
}
