import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Avatar } from '@/components/Avatar'
import { Icon } from '@/components/icons'
import { SkillTag } from '@/components/ui/SkillTag'
import { ContactOptions } from '@/components/ContactOptions'
import { ReportButton } from '@/components/ReportButton'
import { ViewTracker } from '@/components/ViewTracker'
import { formatRate } from '@/lib/format'
import { site } from '@/lib/site'
import { getViewer, requireClientAccess } from '@/lib/access'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const viewer = await getViewer()
  const isClient = viewer?.role === 'client' || viewer?.role === 'admin'
  if (!isClient) {
    return {
      title: 'Find Talent | Umsebenzi Hub',
      robots: { index: false, follow: false },
    }
  }

  const freelancers = await sql`
    SELECT p.full_name, f.headline FROM freelancer_profiles f
    JOIN profiles p ON f.user_id = p.id
    WHERE f.slug = ${params.slug} AND f.status = 'approved'
  `
  const freelancer = freelancers[0]
  if (!freelancer) return { title: 'Freelancer Not Found' }

  return {
    title: `${freelancer.full_name} - ${freelancer.headline} | Umsebenzi Hub`,
    description: `Hire ${freelancer.full_name} on Umsebenzi Hub. ${freelancer.headline}`,
    openGraph: {
      title: freelancer.full_name,
      description: freelancer.headline,
      type: 'profile',
      url: `${site.url}/freelancers/${params.slug}`,
    },
  }
}

export default async function FreelancerProfilePage({ params }: { params: { slug: string } }) {
  await requireClientAccess(`/freelancers/${params.slug}`)

  const freelancers = await sql`
    SELECT f.*, p.id as user_id, p.full_name, COALESCE(f.city, p.city) AS city,
           p.avatar_url, p.whatsapp_number, u.email, c.name as category_name,
           COALESCE(AVG(r.rating), 0)::float as rating, COUNT(r.id)::int as reviews_count
    FROM freelancer_profiles f
    JOIN profiles p ON f.user_id = p.id
    JOIN "user" u ON p.id = u.id
    LEFT JOIN categories c ON f.category_id = c.id
    LEFT JOIN reviews r ON r.freelancer_id = p.id
    WHERE f.slug = ${params.slug} AND f.status = 'approved'
    GROUP BY f.id, p.id, u.id, c.id
  `

  const freelancer = freelancers[0]
  if (!freelancer) notFound()

  const skillsData = await sql`
    SELECT s.name FROM freelancer_skills fs
    JOIN skills s ON fs.skill_id = s.id
    WHERE fs.freelancer_id = ${freelancer.id}
  `

  const portfolioItems = await sql`
    SELECT * FROM portfolio_items WHERE freelancer_id = ${freelancer.id} ORDER BY created_at DESC
  `

  const certDocs = await sql`
    SELECT id, title, issuer, year, verification_url, file_url, file_name
    FROM freelancer_documents
    WHERE freelancer_id = ${freelancer.id}
      AND doc_type IN ('certificate', 'licence')
    ORDER BY created_at DESC
  `

  const reviews = await sql`
    SELECT r.*, p.full_name as client_name
    FROM reviews r
    JOIN profiles p ON r.client_id = p.id
    WHERE r.freelancer_id = ${freelancer.user_id}
    ORDER BY r.created_at DESC
  `

  const contextUrl = `${site.url}/freelancers/${freelancer.slug}`
  const skills = skillsData.map((s: any) => s.name)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: freelancer.full_name,
    description: freelancer.bio,
    jobTitle: freelancer.headline,
    address: {
      '@type': 'PostalAddress',
      addressLocality: freelancer.city || 'Zimbabwe',
      addressCountry: 'ZW',
    },
    knowsAbout: skills,
    url: contextUrl,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <ViewTracker freelancerId={freelancer.id} />

        <div className="glass-strong rounded-3xl p-5 shadow-glass sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4 sm:gap-6">
              <Avatar name={freelancer.full_name} src={freelancer.avatar_url} size={80} />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl text-gray-900 dark:text-white sm:text-3xl">
                    {freelancer.full_name}
                  </h1>
                  <span className="text-brand" title="Verified profile">
                    <Icon name="check-badge" size={22} />
                  </span>
                </div>
                <p className="mt-1 font-typewriter text-base text-gray-600 sm:text-lg dark:text-gray-400">
                  {freelancer.headline}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Icon name="map-pin" size={14} /> {freelancer.city || 'Zimbabwe'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="briefcase" size={14} /> {freelancer.category_name}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="globe" size={14} /> {freelancer.languages || 'English'}
                  </span>
                  {freelancer.work_mode && (
                    <span className="flex items-center gap-1">
                      <Icon name="globe" size={14} />{' '}
                      {String(freelancer.work_mode).replace('_', ' ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ReportButton targetType="freelancer" targetId={freelancer.id} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-5 border-y border-gray-200/60 py-5 sm:mt-8 sm:py-6 dark:border-white/10">
            <div className="min-w-[140px] flex-1">
              <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                Hourly rate
              </p>
              <p className="font-display text-xl text-gray-900 dark:text-white">
                {freelancer.hourly_rate
                  ? formatRate(freelancer.hourly_rate, freelancer.currency)
                  : 'Ask'}
              </p>
            </div>
            {freelancer.monthly_rate && (
              <div className="min-w-[140px] flex-1">
                <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                  Monthly
                </p>
                <p className="font-display text-xl text-gray-900 dark:text-white">
                  {formatRate(freelancer.monthly_rate, freelancer.currency)}
                </p>
              </div>
            )}
            {freelancer.project_from && (
              <div className="min-w-[140px] flex-1">
                <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                  Projects from
                </p>
                <p className="font-display text-xl text-gray-900 dark:text-white">
                  {formatRate(freelancer.project_from, freelancer.currency)}
                </p>
              </div>
            )}
            <div className="min-w-[140px] flex-1">
              <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                Rating
              </p>
              <p className="flex items-center gap-1 font-display text-xl text-gray-900 dark:text-white">
                <Icon name="star" size={18} className="text-brand" />
                {freelancer.reviews_count > 0 ? Number(freelancer.rating).toFixed(1) : 'New'}
                <span className="text-sm font-normal text-gray-400">
                  ({freelancer.reviews_count})
                </span>
              </p>
            </div>
            <div className="min-w-[140px] flex-1">
              <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                Availability
              </p>
              <p className="font-display text-xl capitalize text-brand">
                {freelancer.availability}
              </p>
            </div>
            <div className="flex w-full items-center md:w-auto md:min-w-[220px] md:flex-1 md:justify-end">
              <ContactOptions
                targetId={freelancer.user_id}
                targetName={freelancer.full_name}
                phone={freelancer.whatsapp_number}
                email={freelancer.email}
                contextTitle={freelancer.headline}
                contextUrl={contextUrl}
              />
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl text-gray-900 dark:text-white">About</h2>
            <p className="mt-3 whitespace-pre-wrap font-typewriter text-gray-600 dark:text-gray-300">
              {freelancer.bio || 'This freelancer has not added a bio yet.'}
            </p>
          </div>

          {freelancer.offerings && (
            <div className="mt-8">
              <h2 className="font-display text-xl text-gray-900 dark:text-white">
                What they offer
              </h2>
              <p className="mt-3 whitespace-pre-wrap font-typewriter text-gray-600 dark:text-gray-300">
                {freelancer.offerings}
              </p>
            </div>
          )}

          <div className="mt-8">
            <h2 className="font-display text-xl text-gray-900 dark:text-white">
              Skills and expertise
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((s) => <SkillTag key={s}>{s}</SkillTag>)
              ) : (
                <p className="font-typewriter text-sm text-gray-500">No skills listed yet.</p>
              )}
            </div>
          </div>

          {certDocs.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-xl text-gray-900 dark:text-white">
                Certifications
              </h2>
              <ul className="mt-3 space-y-2">
                {certDocs.map((cert: any) => (
                  <li
                    key={cert.id}
                    className="glass flex flex-col gap-2 rounded-xl p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm text-gray-900 dark:text-white">
                        {cert.title}
                      </p>
                      {(cert.issuer || cert.year) && (
                        <p className="font-typewriter text-xs text-gray-500 dark:text-gray-400">
                          {[cert.issuer, cert.year].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      {cert.file_url && (
                        <a
                          href={cert.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-typewriter text-xs font-medium text-brand hover:underline"
                        >
                          View certificate
                        </a>
                      )}
                      {cert.verification_url && (
                        <a
                          href={cert.verification_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-typewriter text-xs font-medium text-brand hover:underline"
                        >
                          Verify →
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
              Portfolio: proof of work
            </h2>
            {portfolioItems.length === 0 ? (
              <p className="font-typewriter text-sm text-gray-500">
                No portfolio items added yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {portfolioItems.map((item: any) => (
                  <div
                    key={item.id}
                    className="group relative aspect-video overflow-hidden rounded-xl border border-gray-200/60 bg-gray-50/50 dark:border-white/10 dark:bg-white/5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/60 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                      <p className="font-display text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      {item.role && (
                        <p className="font-typewriter text-[11px] uppercase tracking-[0.08em] text-white/70">
                          {item.role}
                          {item.client_name ? ` · ${item.client_name}` : ''}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-1 line-clamp-2 font-typewriter text-xs text-white/80">
                          {item.description}
                        </p>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] text-white underline"
                        >
                          View project →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-gray-200/60 pt-8 dark:border-white/10">
            <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
              Reviews ({freelancer.reviews_count})
            </h2>
            {reviews.length === 0 ? (
              <p className="font-typewriter text-sm text-gray-500">No reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((r: any) => (
                  <div key={r.id} className="rounded-2xl bg-gray-50/50 p-5 dark:bg-white/5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display font-medium text-gray-900 dark:text-white">
                        {r.client_name}
                      </p>
                      <div className="flex text-brand">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={
                              star <= r.rating ? 'text-brand' : 'text-gray-300 dark:text-gray-600'
                            }
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 font-typewriter text-sm text-gray-600 dark:text-gray-300">
                      {r.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
