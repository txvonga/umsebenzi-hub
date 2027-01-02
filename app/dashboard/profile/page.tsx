import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { ProfileForm } from './ProfileForm'
import { ClientProfileForm } from './ClientProfileForm'

export default async function EditProfilePage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  let baseProfile = (
    await sql`SELECT role, full_name, whatsapp_number, avatar_url, city FROM profiles WHERE id = ${session.user.id}`
  )[0]

  if (!baseProfile) {
    const userRole = (session.user as any).role || 'freelancer'
    await sql`INSERT INTO profiles (id, full_name, role) VALUES (${session.user.id}, ${session.user.name}, ${userRole})`
    baseProfile = (
      await sql`SELECT role, full_name, whatsapp_number, avatar_url, city FROM profiles WHERE id = ${session.user.id}`
    )[0]
  }

  const role = baseProfile?.role || 'freelancer'

  if (role === 'client' || role === 'admin') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl text-gray-900 dark:text-white">
            Edit your profile
          </h1>
          <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
            This is how freelancers see you when they receive a message or open one of your job
            posts.
          </p>
        </div>

        <ClientProfileForm
          full_name={baseProfile?.full_name || ''}
          whatsapp_number={baseProfile?.whatsapp_number || ''}
          avatar_url={baseProfile?.avatar_url || null}
          city={baseProfile?.city || ''}
        />
      </div>
    )
  }

  const categories = await sql`SELECT id, name FROM categories ORDER BY name ASC`

  const fProfiles = await sql`
    SELECT * FROM freelancer_profiles WHERE user_id = ${session.user.id}
  `
  const profile = fProfiles[0] || null

  let skills: string[] = []
  if (profile) {
    const skillsData = await sql`
      SELECT s.name FROM freelancer_skills fs
      JOIN skills s ON fs.skill_id = s.id
      WHERE fs.freelancer_id = ${profile.id}
    `
    skills = skillsData.map((s: any) => s.name)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Edit your profile</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          This is how clients see you in the directory. Add your skills, offerings and rates, and
          manage certifications and documents from the Documents page.
        </p>
      </div>

      <ProfileForm
        profile={profile}
        categories={categories}
        whatsapp_number={baseProfile?.whatsapp_number || ''}
        existingSkills={skills}
        avatar_url={baseProfile?.avatar_url || null}
      />
    </div>
  )
}
