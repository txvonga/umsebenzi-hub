import { site } from '@/lib/site'

export const metadata = { title: 'About | Umsebenzi Hub' }

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">About {site.name}</h1>
        <p className="mt-4 text-lg font-medium text-brand">{site.tagline}</p>

        <div className="mt-8 space-y-6 text-gray-600 dark:text-gray-300">
          <p className="leading-relaxed">
            {site.name} is a Zimbabwean marketplace for freelancers and remote workers. Our mission is
            simple: help skilled Zimbabweans get discovered and hired, from Harare to Bulawayo, Mutare
            to Victoria Falls, while giving local businesses, NGOs, startups and international
            companies a trusted way to find reliable talent.
          </p>
          <p className="leading-relaxed">
            We believe in simple language, fair dealing and honest work. Every profile and job is
            reviewed before it goes live. Every contact happens on WhatsApp or via our platform. And we will never charge
            anyone a fee to get hired.
          </p>
        </div>
      </div>
    </div>
  )
}
