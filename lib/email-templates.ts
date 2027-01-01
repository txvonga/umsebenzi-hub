const BRAND = '#E53E3E'
const BRAND_DARK = '#9B2C2C'
const INK = '#0A0A0A'
const MUTED = '#6B7280'
const PAPER = '#FAF8F5'

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function wrap(title: string, body: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:${PAPER};font-family:'Courier New',Courier,monospace;color:${INK};">
    <div style="max-width:560px;margin:0 auto;padding:32px 20px;">
      <div style="border:2px solid #000;background:#fff;padding:24px;box-shadow:4px 4px 0 #000;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:${BRAND};font-weight:bold;">Umsebenzi Hub</div>
        <h1 style="font-size:22px;line-height:1.25;margin:12px 0 20px;color:${INK};">${title}</h1>
        ${body}
        <p style="margin-top:24px;font-size:12px;line-height:1.5;color:${MUTED};border-top:1px solid #E5E7EB;padding-top:16px;">
          Never pay a fee to get a job. Umsebenzi Hub will never ask you for payment.
        </p>
      </div>
      <p style="font-size:11px;color:#9CA3AF;text-align:center;margin-top:16px;line-height:1.5;">
        You are receiving this because you have an Umsebenzi Hub account.
      </p>
    </div>
  </body>
</html>`
}

function paragraph(text: string): string {
  return `<p style="font-size:15px;line-height:1.6;margin:0 0 14px;color:#333;">${text}</p>`
}

function callout(inner: string): string {
  return `<div style="border-left:4px solid ${BRAND};background:#FFF5F5;padding:12px 16px;margin:0 0 18px;font-size:14px;line-height:1.6;color:#333;">${inner}</div>`
}

function cta(href: string, label: string): string {
  return `<a href="${href}" style="display:inline-block;padding:12px 20px;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:bold;text-transform:uppercase;letter-spacing:0.08em;font-size:13px;border:2px solid ${BRAND_DARK};box-shadow:3px 3px 0 ${BRAND_DARK};">${label}</a>`
}

export function newMessageEmail({
  recipientName,
  senderName,
  preview,
  link,
}: {
  recipientName: string
  senderName: string
  preview: string
  link: string
}) {
  return wrap(
    `New message from ${escapeHtml(senderName)}`,
    `${paragraph(`Hi ${escapeHtml(recipientName)},`)}
     ${paragraph(`<strong>${escapeHtml(senderName)}</strong> sent you a message on Umsebenzi Hub:`)}
     ${callout(`“${escapeHtml(preview)}”`)}
     ${cta(link, 'View message')}`
  )
}

export function newProposalEmail({
  recipientName,
  freelancerName,
  jobTitle,
  link,
}: {
  recipientName: string
  freelancerName: string
  jobTitle: string
  link: string
}) {
  return wrap(
    `New proposal on “${escapeHtml(jobTitle)}”`,
    `${paragraph(`Hi ${escapeHtml(recipientName)},`)}
     ${paragraph(`<strong>${escapeHtml(freelancerName)}</strong> has submitted a proposal for your job:`)}
     ${callout(`<strong>${escapeHtml(jobTitle)}</strong>`)}
     ${cta(link, 'Review proposal')}`
  )
}

export function proposalStatusEmail({
  recipientName,
  jobTitle,
  status,
  link,
}: {
  recipientName: string
  jobTitle: string
  status: 'shortlisted' | 'accepted'
  link: string
}) {
  const accepted = status === 'accepted'
  return wrap(
    accepted ? 'Your proposal was accepted' : 'You were shortlisted',
    `${paragraph(`Hi ${escapeHtml(recipientName)},`)}
     ${paragraph(
       accepted
         ? `Good news — your proposal for <strong>${escapeHtml(jobTitle)}</strong> has been accepted. Reach out to the client to get started.`
         : `Your proposal for <strong>${escapeHtml(jobTitle)}</strong> has been shortlisted. The client is reviewing proposals now.`
     )}
     ${cta(link, accepted ? 'Open dashboard' : 'View proposal')}`
  )
}
