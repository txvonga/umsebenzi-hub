import { sql } from '@/lib/db'
import { site } from '@/lib/site'
import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = await sql`SELECT slug, created_at FROM jobs WHERE status = 'approved'`

  const jobUrls = jobs.map((j: any) => ({
    url: `${site.url}/jobs/${j.slug}`,
    lastModified: new Date(j.created_at),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }))

  const staticUrls = [
    { url: site.url, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1 },
    { url: `${site.url}/jobs`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${site.url}/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${site.url}/faq`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${site.url}/safety`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 },
  ]

  return [...staticUrls, ...jobUrls]
}
