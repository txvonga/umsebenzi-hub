import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { DocumentManager } from './DocumentManager'

export default async function DocumentsPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const profiles = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${session.user.id}`
  if (profiles.length === 0) redirect('/dashboard/profile')
  const freelancerId = profiles[0].id

  const docs = await sql`
    SELECT id, title, doc_type, file_url, file_name, file_format,
           issuer, year, verification_url, created_at
    FROM freelancer_documents
    WHERE freelancer_id = ${freelancerId}
    ORDER BY created_at DESC
  `

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Documents</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Upload your CV, certificates, licences and ID here. CVs, certificates and licences must
          be PDF. Certificates and licences with a file also appear on your public profile, and you
          can attach any document to a proposal when you apply for a gig.
        </p>
      </div>

      <DocumentManager
        items={docs.map((d: any) => ({
          id: d.id,
          title: d.title,
          doc_type: d.doc_type,
          file_url: d.file_url,
          file_name: d.file_name,
          file_format: d.file_format,
          issuer: d.issuer,
          year: d.year,
          verification_url: d.verification_url,
          created_at: new Date(d.created_at).toISOString(),
        }))}
      />
    </div>
  )
}
