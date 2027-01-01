import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { PortfolioForm } from './PortfolioForm'
import { deletePortfolioItem } from '@/lib/actions/portfolio'
import Image from 'next/image'

export default async function PortfolioPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const profiles = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${session.user.id}`
  const profile = profiles[0]
  if (!profile) redirect('/dashboard/profile')

  const items = await sql`
    SELECT * FROM portfolio_items
    WHERE freelancer_id = ${profile.id}
    ORDER BY created_at DESC
  `

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Portfolio</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Proof of projects you have done before. Show clients real work you have delivered —
          screenshots, photos, links.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">Add New Item</h2>
          <PortfolioForm />
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
            Your Work ({items.length}/12)
          </h2>
          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="glass-strong rounded-2xl p-6 text-center shadow-glass">
                <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  No portfolio items yet.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="glass-strong flex gap-4 rounded-2xl p-4 shadow-glass">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-white/5">
                    <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-display font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="truncate font-typewriter text-sm text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap gap-1.5 font-typewriter text-[10px] uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      {item.role && (
                        <span className="rounded border border-black/10 px-1.5 py-0.5 dark:border-white/10">
                          {item.role}
                        </span>
                      )}
                      {item.category && (
                        <span className="rounded border border-black/10 px-1.5 py-0.5 dark:border-white/10">
                          {item.category}
                        </span>
                      )}
                      {item.client_name && (
                        <span className="rounded border border-black/10 px-1.5 py-0.5 dark:border-white/10">
                          {item.client_name}
                        </span>
                      )}
                    </div>
                  </div>
                  <form
                    action={async () => {
                      'use server'
                      await deletePortfolioItem(item.id)
                    }}
                  >
                    <button
                      type="submit"
                      className="font-typewriter text-sm font-medium text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </form>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
