import { Resend } from 'resend'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const FROM = process.env.RESEND_FROM ?? 'Umsebenzi Hub <onboarding@resend.dev>'

export type SendEmailArgs = {
  to: string
  subject: string
  html: string
}

/**
 * Sends an email via Resend. Never throws — a failed email must not break
 * the server action that triggered it. Logs the failure for Vercel logs.
 */
export async function sendEmail({ to, subject, html }: SendEmailArgs): Promise<boolean> {
  if (!resend) {
    console.warn('[email] RESEND_API_KEY not set — skipping email to', to)
    return false
  }
  try {
    const { error } = await resend.emails.send({ from: FROM, to, subject, html })
    if (error) {
      console.error('[email] Resend error:', error, { to, subject })
      return false
    }
    return true
  } catch (err) {
    console.error('[email] Unexpected error:', err, { to, subject })
    return false
  }
}
