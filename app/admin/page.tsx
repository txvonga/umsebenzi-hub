import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { AdminActions } from './AdminActions'
import { ReportActions } from './ReportActions'
import { FreelancerDocuments } from '@/components/admin/FreelancerDocuments'
import { Icon } from '@/components/icons'
import { timeAgo } from '@/lib/format'

export default async function AdminPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const profiles = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  if (profiles[0]?.role !== 'admin') redirect('/dashboard')

  const pendingJobs = await sql`
    SELECT j.id, j.title, j.created_at, p.full_name as client_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    WHERE j.status = 'pending'
    ORDER BY j.created_at ASC
  `

  const pendingFreelancers = await sql`
    SELECT f.id, f.headline, f.slug, f.created_at, p.full_name, p.id as user_id, p.is_verified,
           COALESCE((
             SELECT jsonb_agg(jsonb_build_object(
               'id', d.id,
               'title', d.title,
               'doc_type', d.doc_type,
               'file_url', d.file_url,
               'file_name', d.file_name,
               'file_format', d.file_format,
               'issuer', d.issuer,
               'year', d.year,
               'verification_url', d.verification_url
             ) ORDER BY d.created_at DESC)
             FROM freelancer_documents d
             WHERE d.freelancer_id = f.id
           ), '[]'::jsonb) AS documents
    FROM freelancer_profiles f
    JOIN profiles p ON f.user_id = p.id
    WHERE f.status = 'pending'
    ORDER BY f.created_at ASC
  `

  const reports = await sql`
    SELECT r.*, p.full_name as reporter_name
    FROM reports r
    JOIN profiles p ON r.reporter_id = p.id
    WHERE r.status = 'pending'
    ORDER BY r.created_at DESC
  `

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Admin dashboard</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Review pending content and manage safety reports. Check freelancer documents before
          verifying.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Pending Jobs */}
        <div className="space-y-4">
          <h2 className="flex items-center justify-between font-display text-xl text-gray-900 dark:text-white">
            Pending jobs
            <span className="rounded-full bg-yellow-100/80 px-3 py-1 font-typewriter text-sm font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
              {pendingJobs.length}
            </span>
          </h2>
          {pendingJobs.length === 0 ? (
            <div className="glass-strong rounded-2xl p-6 text-center shadow-glass">
              <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                No pending jobs.
              </p>
            </div>
          ) : (
            pendingJobs.map((job) => (
              <div key={job.id} className="glass-strong rounded-2xl p-6 shadow-glass">
                <h3 className="font-display font-semibold text-gray-900 dark:text-white">
                  {job.title}
                </h3>
                <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  By {job.client_name} · {timeAgo(job.created_at)}
                </p>
                <AdminActions id={job.id} type="job" />
              </div>
            ))
          )}
        </div>

        {/* Pending Freelancers */}
        <div className="space-y-4">
          <h2 className="flex items-center justify-between font-display text-xl text-gray-900 dark:text-white">
            Pending freelancers
            <span className="rounded-full bg-yellow-100/80 px-3 py-1 font-typewriter text-sm font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
              {pendingFreelancers.length}
            </span>
          </h2>
          {pendingFreelancers.length === 0 ? (
            <div className="glass-strong rounded-2xl p-6 text-center shadow-glass">
              <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                No pending freelancers.
              </p>
            </div>
          ) : (
            pendingFreelancers.map((freelancer) => (
              <div key={freelancer.id} className="glass-strong rounded-2xl p-6 shadow-glass">
                <h3 className="font-display font-semibold text-gray-900 dark:text-white">
                  {freelancer.full_name}
                </h3>
                <p className="mt-1 truncate font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  {freelancer.headline}
                </p>
                <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
                  Submitted {timeAgo(freelancer.created_at)}
                </p>
                <FreelancerDocuments documents={freelancer.documents || []} />
                <AdminActions
                  id={freelancer.id}
                  type="freelancer"
                  userId={freelancer.user_id}
                  isVerified={freelancer.is_verified}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reports */}
      <div className="mt-12 space-y-4">
        <h2 className="flex items-center gap-2 font-display text-xl text-red-600 dark:text-red-400">
          <Icon name="alert" size={20} />
          Safety reports
          <span className="rounded-full bg-red-100/80 px-3 py-1 font-typewriter text-sm font-bold text-red-800 dark:bg-red-900/30 dark:text-red-400">
            {reports.length}
          </span>
        </h2>
        {reports.length === 0 ? (
          <div className="glass-strong rounded-2xl p-6 text-center shadow-glass">
            <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
              No pending reports. Great job.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reports.map((report) => (
              <div
                key={report.id}
                className="glass-strong rounded-2xl border-red-200/50 bg-red-50/50 p-6 shadow-glass dark:border-red-900/30 dark:bg-red-900/10"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-red-800 dark:text-red-400">
                      {report.reason}
                    </h3>
                    <p className="mt-1 font-typewriter text-xs text-red-600 dark:text-red-500">
                      {report.target_type === 'job' ? 'Job' : 'Freelancer'} ID:{' '}
                      {String(report.target_id).split('-')[0]}...
                    </p>
                  </div>
                  <span className="shrink-0 font-typewriter text-xs text-red-500">
                    {timeAgo(report.created_at)}
                  </span>
                </div>
                <p className="mt-3 rounded-lg bg-white/60 p-3 font-typewriter text-sm text-red-700 dark:bg-black/20 dark:text-red-300">
                  {report.details || 'No additional details provided.'}
                </p>
                <p className="mt-2 font-typewriter text-xs text-red-500">
                  Reported by: {report.reporter_name}
                </p>
                <ReportActions id={report.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
