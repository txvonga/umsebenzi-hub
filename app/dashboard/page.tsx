import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'
import { FreelancerDashboard } from '@/components/dashboard/FreelancerDashboard'
import { ClientDashboard } from '@/components/dashboard/ClientDashboard'
import { getRecommendedJobs } from '@/lib/data/jobs'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  let profileResult = await sql`SELECT * FROM profiles WHERE id = ${session.user.id}`
  let profile = profileResult[0]

  if (!profile) {
    const userRole = (session.user as any).role || 'freelancer'
    await sql`INSERT INTO profiles (id, full_name, role) VALUES (${session.user.id}, ${session.user.name}, ${userRole})`
    profileResult = await sql`SELECT * FROM profiles WHERE id = ${session.user.id}`
    profile = profileResult[0]
  }

  let clientJobs: any[] = []
  let recommendedJobs: any[] = []
  let completeness = 0
  let whatsappClicks = 0
  let profileViews = 0

  if (profile.role === 'client') {
    clientJobs = await sql`
      SELECT j.*, c.name as category_name
      FROM jobs j
      LEFT JOIN categories c ON j.category_id = c.id
      WHERE j.client_id = ${session.user.id}
      ORDER BY j.created_at DESC
      LIMIT 3
    `
  } else {
    const fProfiles = await sql`SELECT * FROM freelancer_profiles WHERE user_id = ${session.user.id}`
    const fProfile = fProfiles[0]

    let skillsCount = 0
    if (fProfile) {
      profileViews = fProfile.view_count || 0

      const skills = await sql`SELECT id FROM freelancer_skills WHERE freelancer_id = ${fProfile.id}`
      skillsCount = skills.length

      const clicks = await sql`
        SELECT COUNT(*) as count FROM contact_events
        WHERE target_type = 'freelancer' AND target_id = ${fProfile.id}
      `
      whatsappClicks = Number(clicks[0].count)

      if (fProfile.category_id) {
        recommendedJobs = await getRecommendedJobs(fProfile.category_id)
      }
    }

    // Completeness: six checkpoints. Rate counts if any of hourly / monthly /
    // project-from is set (hourly alone is no longer required).
    let filled = 0
    if (fProfile?.headline) filled++
    if (fProfile?.bio) filled++
    if (fProfile?.category_id) filled++
    if (fProfile?.hourly_rate || fProfile?.monthly_rate || fProfile?.project_from) filled++
    if (profile.whatsapp_number) filled++
    if (skillsCount > 0) filled++
    completeness = Math.round((filled / 6) * 100)
  }

  const firstName = (profile.full_name || '').trim().split(/\s+/)[0] || 'there'

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-gray-900 dark:text-white">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
            {profile.role === 'client'
              ? 'Manage your job posts and hires.'
              : 'Manage your profile and proposals.'}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-typewriter text-xs font-bold uppercase tracking-[0.08em] text-brand backdrop-blur-sm dark:border-brand/30 dark:bg-brand/10">
          {profile.role}
        </div>
      </div>

      {profile.role === 'client' ? (
        <ClientDashboard profile={profile} recentJobs={clientJobs} />
      ) : (
        <FreelancerDashboard
          profile={profile}
          completeness={completeness}
          whatsappClicks={whatsappClicks}
          profileViews={profileViews}
          recommendedJobs={recommendedJobs}
        />
      )}
    </div>
  )
}
