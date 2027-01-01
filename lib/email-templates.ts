const wrap = (title: string, body: string) => `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#faf8f5;font-family:'Courier New',Courier,monospace;color:#0a0a0a;">
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;">
      <div style="border:2px solid #000;background:#fff;padding:24px;box-shadow:4px 4px 0 #000;">
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#e53e3e;font-weight:bold;">Umsebenzi Hub</div>
        <h1 style="font-size:22px;margin:12px 0 20px;line-height:1.2;">${title}</h1>
        ${body}
        <p style="margin-top:24px;font-size:12px;color:#666;">
          Never pay a fee to get a job. Umsebenzi Hub will never ask for payment.
        </p>
      </div>
      <p style="font-size:11px;color:#888;text-align:center;margin-top:16px;">
        You're receiving this because you have an Umsebenzi Hub account.
      </p>
    </div>
  </body>
</html>`

const p = (text: string) =>
  `<p style="font-size:15px;line-height:1.6;margin:0 0 16px;color:#333;">${text}</p>`

const cta = (href: string, label: string) =>
  `<a href="${href}" style="display:inline-block;padding:12px 20px;background:#e53e3e;color:#fff;text-decoration:none;font-weight:bold;text-transform:uppercase;letter-spacing:0.08em;font-size:13px;border:2px solid #000;box-shadow:4px 4px 0 #000;">${label}</a>`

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
    `New message from ${escape(senderName)}`,
    `${p(`Hi ${escape(recipientName)},`)}
     ${p(`<strong>${escape(senderName)}</strong> sent you a message:`)}
     ${p(`<em style="color:#555;">&ldquo;${escape(preview)}&rdquo;</em>`)}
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
    `New proposal on “${escape(jobTitle)}”`,
    `${p(`Hi ${escape(recipientName)},`)}
     ${p(`<strong>${escape(freelancerName)}</strong> has submitted a proposal for your job <strong>${escape(jobTitle)}</strong>.`)}
     ${cta(link, 'Review proposal')}`
  )
}

export function proposalAcceptedEmail({
  recipientName,
  jobTitle,
  link,
}: {
  recipientName: string
  jobTitle: string
  link: string
}) {
  return wrap(
    `Your proposal was accepted`,
    `${p(`Hi ${escape(recipientName)},`)}
     ${p(`Good news — your proposal for <strong>${escape(jobTitle)}</strong> has been accepted. Reach out to the client to get started.`)}
     ${cta(link, 'Open job')}`
  )
}

export function welcomeEmail({ name, link }: { name: string; link: string }) {
  return wrap(
    `Welcome to Umsebenzi Hub`,
    `${p(`Hi ${escape(name)},`)}
     ${p(`Your account is live. Complete your profile so clients can find you, and start browsing jobs today.`)}
     ${cta(link, 'Go to dashboard')}`
  )
}

function escape(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
