import Image from 'next/image'
import { getInitials } from '@/lib/utils'

export function Avatar({
  name,
  src,
  size = 56,
}: {
  name: string
  src: string | null
  size?: number
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={`${name}'s profile picture`}
        width={size}
        height={size}
        className="rounded-full object-cover ring-2 ring-white/60 dark:ring-white/10"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full border border-brand/20 bg-gradient-to-br from-brand/10 to-brand/5 font-semibold text-brand shadow-sm ring-2 ring-white/60 dark:border-brand/30 dark:from-brand/20 dark:to-brand/10 dark:ring-white/10"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  )
}
