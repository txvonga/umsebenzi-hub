import Image from 'next/image'
import clsx from 'clsx'

type PhotoProps = {
  className?: string
  priority?: boolean
}

const frame =
  'relative overflow-hidden rounded-2xl border-2 border-black/10 bg-gray-100 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)] dark:border-white/10 dark:bg-white/5'

/** Hero: Remote team / freelancer working */
export function HeroRemoteWorkPhoto({ className, priority }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[4/3]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
        alt="Remote team collaborating around a laptop"
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover"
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
        src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
        alt="Team reviewing work on a laptop"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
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
        alt="Two colleagues collaborating on a laptop"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  )
}

/** Card 3: Flexible payments (mobile money / USD & ZiG) */
export function FlexiblePayPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/10]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80"
        alt="Person using a smartphone for a mobile payment"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  )
}

/** Workflow: Freelancers */
export function FreelancerWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
        alt="Laptop with code editor open"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  )
}

/** Workflow: Clients */
export function ClientWorkflowPhoto({ className }: PhotoProps) {
  return (
    <div className={clsx(frame, 'aspect-[16/9]', className)}>
      <Image
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
        alt="Team planning a project at a workshop"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  )
}
