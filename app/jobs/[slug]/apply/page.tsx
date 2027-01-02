import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import { ApplyForm } from './ApplyForm'
import { requireFreelancerAccount } from '@/lib/access'

function parseJsonArray(raw: unknown): any[] {
  let arr: unknown = raw
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw)
    } catch {
      arr = []
    }
  }
  return Array.isArray(arr) ? arr : []
}

export default async function ApplyPage({ params }: { params: { slug: string } }) {
  const viewer = await requireFreelancerAccount(`/jobs/${params.slug}/apply`)

  const jobs = await sql`
    SELECT j.id, j.title, j.required_documents, p.full_name as client_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    WHERE j.slug = ${params.slug} AND j.status = 'approved'
  `

  const job = jobs[0]
  if (!job) notFound()

  const fProfiles = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${viewer.userId}`

  const myDocuments =
    fProfiles.length > 0
      ? await sql`
          SELECT id, title, doc_type, file_url, file_name
          FROM freelancer_documents
          WHERE freelancer_id = ${fProfiles[0].id}
            AND file_url IS NOT NULL
          ORDER BY created_at DESC
        `
      : []

  const requiredDocuments = parseJsonArray(job.required_documents)
    .filter((x: any) => x && typeof x.label === 'string' && x.label.trim())
    .map((x: any) => ({ label: x.label, required: !!x.required }))

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <ApplyForm
        jobId={job.id}
        jobTitle={job.title}
        clientName={job.client_name}
        requiredDocuments={requiredDocuments}
        myDocuments={myDocuments.map((d: any) => ({
          id: d.id,
          title: d.title,
          doc_type: d.doc_type,
          file_url: d.file_url,
          file_name: d.file_name,
        }))}
      />
    </div>
  )
}
