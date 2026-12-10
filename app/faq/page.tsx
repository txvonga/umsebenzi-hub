export const metadata = { title: 'FAQ | Umsebenzi Hub' }

export default function FAQPage() {
  const faqs = [
    { q: 'How much does it cost to use Umsebenzi Hub?', a: 'It is completely free to create an account, post jobs, and apply for jobs. We never charge freelancers a fee to get hired.' },
    { q: 'How do I contact a freelancer or client?', a: 'You can use our inbuilt messaging system directly on the platform, or click the "WhatsApp" button on any job or profile page to open a pre-filled message on your phone.' },
    { q: 'How long does it take for my job or profile to go live?', a: 'Our admin team reviews all jobs and profiles to ensure they meet our safety guidelines. This usually takes less than 24 hours.' },
    { q: 'Does Umsebenzi Hub handle payments?', a: 'No, we do not process payments or hold funds in escrow. Clients and freelancers arrange payment directly between themselves.' },
    { q: 'How do I get a "Verified" badge?', a: 'Our team manually reviews profiles and ID documents for clients and freelancers who apply. Verified badges help build trust but are not a guarantee of work quality.' },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h1>
        <p className="text-gray-500 dark:text-gray-400">Everything you need to know about Umsebenzi Hub.</p>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-strong rounded-2xl p-6 shadow-glass transition-all hover:border-brand/30">
            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
