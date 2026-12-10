export const metadata = { title: 'Privacy Policy | Umsebenzi Hub' }

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
        <div className="space-y-8 text-gray-600 dark:text-gray-400">
          <p className="text-sm">Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
          
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">1. Information We Collect</h2>
            <p className="leading-relaxed">We collect information you provide directly to us, such as your name, email address, phone number, and professional details when you create an account.</p>
          </section>
          
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">2. How We Use Your Information</h2>
            <p className="leading-relaxed">We use your information to operate the platform, connect freelancers with clients, send important updates, and maintain the security of the platform.</p>
          </section>
          
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">3. Data Protection Act Compliance</h2>
            <p className="leading-relaxed">We comply with Zimbabwe&apos;s Cyber and Data Protection Act [Chapter 12:07]. We implement reasonable security measures to protect your personal data from unauthorised access, alteration, or destruction.</p>
          </section>
          
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">4. Sharing Your Information</h2>
            <p className="leading-relaxed">If you are a freelancer, your public profile (name, skills, bio) is visible to the public. Your contact number is only revealed via the WhatsApp click-to-chat feature or through our inbuilt messaging system. We do not sell your personal data to third parties.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
