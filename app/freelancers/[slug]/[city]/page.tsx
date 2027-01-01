import { sql } from '@/lib/db'
import { FreelancerCard } from '@/components/FreelancerCard'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { site } from '@/lib/site'
import type { FreelancerSummary } from '@/types'
import { getViewer, requireClientAccess } from '@/lib/access'

export async function generateMetadata({
  params,
}: {
  params: { slug: string; city: string }
}): Promise<Metadata> {
  const viewer = await getViewer()
  const isClient = viewer?.role === 'client' || viewer?.role === 'admin'
  if (!isClient) {
    return {
      title: 'Find Talent | Umsebenzi Hub',
      robots: { index: false, follow: false },
    }
  }

  const decodedCity = decodeURIComponent(params.city).replace('-', ' ')
  const categoryName = params.slug.replace('-', ' ')
  return {
    title: `Hire a ${categoryName} in ${decodedCity} | Umsebenzi Hub`,
    description: `Find the best freelance ${categoryName} in ${decodedCity}. Hired directly on WhatsApp.`,
    alternates: {
      canonical: `${site.url}/freelancers/${params.slug}/${params.city}`,
    },
  }
}

export default async function SeoFreelancerPage({
  params,
}: {
  params: { slug: string; city: string }
}) {
  await requireClientAccess(`/freelancers/${params.slug}/${params.city}`)

  const decodedCity = decodeURIComponent(params.city).replace('-', ' ')

  const freelancersData = await sql`
    SELECT f.id, f.slug, f.headline, f.hourly_rate, f.currency, f.availability,
           p.full_name, COALESCE(f.city, p.city) AS city, p.avatar_url, p.is_verified,
           p.whatsapp_number, c.name as category_name,
           COALESCE(ARRAY(
             SELECT s.name FROM freelancer_skills fs
             JOIN skills s ON fs.skill_id = s.id
             WHERE fs.freelancer_id = f.id
           ), '{}'::text[]) AS skills
    FROM freelancer_profiles f
    JOIN profiles p ON f.user_id = p.id
    JOIN categories c ON f.category_id = c.id
    WHERE f.status = 'approved' AND c.slug = ${params.slug} AND LOWER(COALESCE(f.city, p.city)) = LOWER(${decodedCity})
    LIMIT 24
  `

  if (freelancersData.length === 0 && params.slug === 'invalid') notFound()

  const freelancers: FreelancerSummary[] = freelancersData.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    full_name: r.full_name,
    headline: r.headline ?? '',
    avatar_url: r.avatar_url,
    city: r.city || 'Zimbabwe',
    category: r.category_name,
    skills: r.skills ?? [],
    hourly_rate: Number(r.hourly_rate),
    currency: r.currency,
    availability: r.availability,
    is_verified: !!r.is_verified,
    rating: null,
    reviews_count: 0,
    whatsapp_number: r.whatsapp_number ?? '',
  }))

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="font-display text-3xl capitalize text-gray-900 dark:text-white sm:text-4xl">
          {params.slug.replace('-', ' ')} in {decodedCity}
        </h1>
        <p className="mt-4 font-typewriter text-gray-500 dark:text-gray-400">
          Find the best {params.slug.replace('-', ' ')} freelancers in {decodedCity}. Hired directly
          on WhatsApp.
        </p>
      </div>

      {freelancers.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-typewriter text-gray-500 dark:text-gray-400">
            No freelancers found in this category and city yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {freelancers.map((f) => (
            <FreelancerCard key={f.id} f={f} />
          ))}
        </div>
      )}
    </div>
  )
}
