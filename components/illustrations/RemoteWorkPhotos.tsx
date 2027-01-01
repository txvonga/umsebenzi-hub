import Image from 'next/image'
import clsx from 'clsx'

type PhotoProps = {
  className?: string
  priority?: boolean
}

// If your files are directly in `public/` instead of `public/images/remote-work/`,
// change this to: const BASE = ''
const BASE = '/images/remote-work'

const frame =
  'relative overflow-hidden rounded-2xl border-2 border-black/10 bg-gray-100 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)] dark:border-white/10 dark:bg-white/5'

/** Hero: Woman with headphones working remotely on a laptop */
export function HeroRemoteWorkPhoto({ className, priority }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[4/3]', className)}>
      <Image
        src={`${BASE}/remotework.jpg`}
        alt="Woman with headphones smiling while working remotely on a laptop"
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/5" />
    </div>
  )
}

/** Card 1: Remote-first opportunities — video call with distributed team */
export function RemoteGlobePhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10]', className)}>
      <Image
        src={`${BASE}/remotework.jpeg`}
        alt="Man on a remote video call with a team on a desktop computer"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Card 2: In-app chat & WhatsApp */
export function WhatsAppChatPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10]', className)}>
      <Image
        src={`${BASE}/chat.jpg`}
        alt="Laptop showing WhatsApp Web next to a phone displaying WhatsApp"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Card 3: Flexible payments — ZimSwitch Online + card */
export function FlexiblePayPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10] bg-white dark:bg-white', className)}>
      <Image
        src={`${BASE}/payment.webp`}
        alt="Laptop showing ZimSwitch Online next to a ZimSwitch bank card"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-right"
      />
    </div>
  )
}

/** Workflow: Freelancers — young professional working from a cafe */
export function FreelancerWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src={`${BASE}/freelancer.jpg`}
        alt="Young freelancer smiling while working on a laptop in a cafe"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Workflow: Clients — agreeing a project across a desk */
export function ClientWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src={`${BASE}/clients.jpg`}
        alt="Client and freelancer shaking hands across a desk with a laptop"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center"
      />
    </div>
  )
}
