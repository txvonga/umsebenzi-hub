'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

const ALLOWED_TYPES = ['cv', 'certificate', 'licence', 'id', 'portfolio', 'other'] as const

export async function addDocument(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const title = ((formData.get('title') as string) || '').trim()
  const doc_type_raw = ((formData.get('doc_type') as string) || 'other').trim()
  const doc_type = (ALLOWED_TYPES as readonly string[]).includes(doc_type_raw)
    ? doc_type_raw
    : 'other'
  const file_url = ((formData.get('file_url') as string) || '').trim()
  const file_name = ((formData.get('file_name') as string) || '').trim() || null
  const file_format = ((formData.get('file_format') as string) || '').trim() || null

  if (!title) throw new Error('Give the document a title.')
  if (!file_url) throw new Error('Upload a file first.')

  const profiles = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${session.user.id}`
  if (profiles.length === 0) throw new Error('Create your freelancer profile first.')
  const freelancer_id = profiles[0].id

  const countRows = await sql`
    SELECT count(*)::int AS n FROM freelancer_documents WHERE freelancer_id = ${freelancer_id}
  `
  if (countRows[0].n >= 20) {
    throw new Error('Document library is limited to 20 files. Remove one first.')
  }

  await sql`
    INSERT INTO freelancer_documents (freelancer_id, title, doc_type, file_url, file_name, file_format)
    VALUES (${freelancer_id}, ${title.slice(0, 160)}, ${doc_type}, ${file_url}, ${file_name}, ${file_format})
  `

  revalidatePath('/dashboard/documents')
  revalidatePath('/dashboard/profile')
}

export async function deleteDocument(id: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const rows = await sql`
    SELECT d.id FROM freelancer_documents d
    JOIN freelancer_profiles f ON d.freelancer_id = f.id
    WHERE d.id = ${id} AND f.user_id = ${session.user.id}
  `
  if (rows.length === 0) throw new Error('Unauthorized')

  await sql`DELETE FROM freelancer_documents WHERE id = ${id}`
  revalidatePath('/dashboard/documents')
  revalidatePath('/dashboard/profile')
}
