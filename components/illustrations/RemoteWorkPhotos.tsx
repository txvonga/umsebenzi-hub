import Image from 'next/image'
import clsx from 'clsx'

type PhotoProps = {
  className?: string
  priority?: boolean
}

const frame =
  'relative overflow-hidden rounded-2xl border-2 border-black/10 bg-gray-100 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)] dark:border-white/10 dark:bg-white/5'

/** Hero: African remote professional / freelancer working */
export function HeroRemoteWorkPhoto({ className, priority }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[4/3]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=1200&q=80"
        alt="African woman freelancer working remotely on a laptop"
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/5" />
    </div>
  )
}

/** Card 1: Remote-first opportunities */
export function RemoteGlobePhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80"
        alt="African woman working remotely at a desk"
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
        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
        alt="African colleagues collaborating over a laptop"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Card 3: Flexible payments (credit cards / cash / USD & ZiG) */
export function FlexiblePayPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
        alt="Credit card and cash payment"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Workflow: Freelancers */
export function FreelancerWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=800&q=80"
        alt="African freelancer working on a laptop"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center"
      />
    </div>
  )
}

/** Workflow: Clients */
export function ClientWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
        alt="African business team reviewing a project together"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center"
      />
    </div>
  )
}
