import clsx from 'clsx'

type ArtProps = {
  className?: string
}

/**
 * Hero illustration: Remote work desk + Zimbabwe-to-world connectivity
 */
export function HeroRemoteWorkArt({ className }: ArtProps) {
  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-2xl border-2 border-black/15 bg-white/80 p-4 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md',
        'dark:border-white/15 dark:bg-[#141416]/90 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]',
        className
      )}
    >
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="Illustration of a remote workspace connected across Zimbabwe and the world"
      >
        <defs>
          <pattern
            id="dotGrid"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.12" />
          </pattern>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5F5" />
            <stop offset="100%" stopColor="#F7FAFC" />
          </linearGradient>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E53E3E" />
            <stop offset="100%" stopColor="#C53030" />
          </linearGradient>
        </defs>

        {/* Background dot grid */}
        <rect width="520" height="420" fill="url(#dotGrid)" className="text-black dark:text-white" />

        {/* Warm glow */}
        <circle cx="410" cy="95" r="85" fill="#E53E3E" opacity="0.08" />
        <circle cx="95" cy="320" r="70" fill="#3B82F6" opacity="0.06" />

        {/* Wi-Fi / Remote connectivity arcs top right */}
        <g className="text-black dark:text-white" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M418 118 C438 98 468 98 488 118" opacity="0.25" />
          <path d="M402 132 C430 104 476 104 504 132" opacity="0.4" />
          <path d="M386 146 C422 110 484 110 520 146" opacity="0.2" />
        </g>

        {/* Globe badge top right */}
        <g transform="translate(392, 36)">
          <rect
            x="0"
            y="0"
            width="92"
            height="92"
            rx="16"
            className="fill-white stroke-black dark:fill-[#1B1B1E] dark:stroke-white/30"
            strokeWidth="2.5"
          />
          <circle
            cx="46"
            cy="46"
            r="26"
            className="stroke-[#E53E3E]"
            strokeWidth="2.4"
            fill="#FFF5F5"
          />
          {/* Meridians */}
          <ellipse cx="46" cy="46" rx="12" ry="26" className="stroke-[#E53E3E]" strokeWidth="1.8" fill="none" />
          <path d="M20 46 H72" className="stroke-[#E53E3E]" strokeWidth="1.8" />
          <path d="M24 34 H68" className="stroke-[#E53E3E]" strokeWidth="1.5" opacity="0.7" />
          <path d="M24 58 H68" className="stroke-[#E53E3E]" strokeWidth="1.5" opacity="0.7" />
          {/* Pin dot */}
          <circle cx="54" cy="52" r="4.5" fill="#E53E3E" />
          <circle cx="54" cy="52" r="8" stroke="#E53E3E" strokeWidth="1.5" opacity="0.45" />
        </g>

        {/* Desk surface line */}
        <path
          d="M36 342 H484"
          className="stroke-black/80 dark:stroke-white/60"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Laptop base & screen */}
        <g transform="translate(112, 128)">
          {/* Screen outer bezel */}
          <rect
            x="0"
            y="0"
            width="268"
            height="170"
            rx="12"
            className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/75"
            strokeWidth="3"
          />
          {/* Inner display */}
          <rect
            x="12"
            y="12"
            width="244"
            height="146"
            rx="6"
            className="stroke-black/15 dark:stroke-white/15"
            strokeWidth="1.5"
            fill="url(#screenGrad)"
          />
          {/* Top window bar */}
          <rect x="12" y="12" width="244" height="22" rx="6" className="fill-black/5 dark:fill-white/10" />
          <circle cx="24" cy="23" r="3.2" fill="#E53E3E" />
          <circle cx="35" cy="23" r="3.2" fill="#F59E0B" />
          <circle cx="46" cy="23" r="3.2" fill="#10B981" />
          <rect x="170" y="19" width="72" height="8" rx="4" fill="#E53E3E" opacity="0.18" />

          {/* Left sidebar (profile / filters) */}
          <rect
            x="22"
            y="44"
            width="66"
            height="104"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-white/5 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <circle cx="55" cy="68" r="13" fill="#E53E3E" opacity="0.18" />
          <circle cx="55" cy="64" r="5" fill="#E53E3E" />
          <path d="M45 77 C45 71 65 71 65 77" stroke="#E53E3E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="32" y="90" width="46" height="6" rx="3" fill="#1A202C" opacity="0.25" />
          <rect x="36" y="102" width="38" height="5" rx="2.5" fill="#E53E3E" opacity="0.55" />
          <rect x="32" y="118" width="46" height="18" rx="4" fill="#E53E3E" opacity="0.14" />
          <rect x="38" y="124" width="34" height="6" rx="3" fill="#E53E3E" />

          {/* Main workspace feed */}
          <rect
            x="98"
            y="44"
            width="148"
            height="44"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-white/5 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <rect x="108" y="54" width="62" height="7" rx="3.5" fill="#1A202C" opacity="0.45" />
          <rect x="108" y="67" width="96" height="5" rx="2.5" fill="#1A202C" opacity="0.2" />
          <rect x="204" y="56" width="32" height="14" rx="4" fill="#10B981" opacity="0.2" />
          <rect x="209" y="61" width="22" height="4" rx="2" fill="#059669" />

          {/* Chat / job card 2 */}
          <rect
            x="98"
            y="96"
            width="148"
            height="52"
            rx="6"
            className="fill-white stroke-black/15 dark:fill-white/5 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <circle cx="116" cy="114" r="9" fill="#E53E3E" opacity="0.2" />
          <text
            x="116"
            y="118"
            textAnchor="middle"
            fontSize="9"
            fontWeight="bold"
            fill="#E53E3E"
          >
            ZW
          </text>
          <rect x="132" y="107" width="72" height="7" rx="3.5" fill="#1A202C" opacity="0.45" />
          <rect x="132" y="119" width="96" height="5" rx="2.5" fill="#1A202C" opacity="0.22" />
          <rect x="108" y="131" width="46" height="9" rx="4" fill="#E53E3E" opacity="0.15" />
          <rect x="160" y="131" width="42" height="9" rx="4" fill="#3B82F6" opacity="0.15" />

          {/* Laptop hinge / stand */}
          <path
            d="M-26 176 H294 L312 190 H-44 Z"
            className="fill-black/5 stroke-black dark:fill-[#27272A] dark:stroke-white/75"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="116" y="190" width="36" height="5" rx="2.5" className="fill-black/30 dark:fill-white/40" />
        </g>

        {/* Floating WhatsApp/Chat bubble left */}
        <g transform="translate(30, 66)">
          <rect
            x="0"
            y="0"
            width="132"
            height="54"
            rx="14"
            className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/30"
            strokeWidth="2.5"
          />
          <circle cx="22" cy="27" r="12" fill="#25D366" opacity="0.2" />
          <path
            d="M17 27 C17 22 27 22 27 27 C27 32 17 32 17 27 Z"
            stroke="#25D366"
            strokeWidth="2.2"
            fill="none"
          />
          <rect x="42" y="16" width="68" height="7" rx="3.5" fill="#1A202C" opacity="0.45" />
          <rect x="42" y="30" width="48" height="6" rx="3" fill="#25D366" opacity="0.75" />
        </g>

        {/* Floating USD / ZiG payment card bottom right */}
        <g transform="translate(368, 258)">
          <rect
            x="0"
            y="0"
            width="122"
            height="62"
            rx="14"
            className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/30"
            strokeWidth="2.5"
          />
          <text
            x="16"
            y="26"
            fontSize="11"
            fontWeight="bold"
            fill="#E53E3E"
            fontFamily="monospace"
          >
            USD / ZiG
          </text>
          <rect x="16" y="36" width="72" height="6" rx="3" fill="#1A202C" opacity="0.35" />
          <circle cx="98" cy="34" r="11" fill="#E53E3E" opacity="0.15" />
          <path d="M93 34 L97 38 L104 30" stroke="#E53E3E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Coffee mug / desk item left bottom */}
        <g transform="translate(54, 286)">
          <rect
            x="0"
            y="0"
            width="34"
            height="42"
            rx="6"
            className="fill-white stroke-black dark:fill-[#1C1C20] dark:stroke-white/70"
            strokeWidth="2.5"
          />
          <path
            d="M34 10 C44 10 44 28 34 28"
            className="stroke-black dark:stroke-white/70"
            strokeWidth="2.5"
            fill="none"
          />
          <path d="M8 10 C10 4 14 6 14 2" stroke="#E53E3E" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <path d="M17 9 C19 3 23 5 23 1" stroke="#E53E3E" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
        </g>

        {/* Zimbabwe Remote Nodes strip bottom */}
        <g transform="translate(128, 358)">
          <rect
            x="0"
            y="0"
            width="264"
            height="38"
            rx="10"
            className="fill-white/90 stroke-black/20 dark:fill-white/5 dark:stroke-white/15"
            strokeWidth="1.8"
          />
          <circle cx="22" cy="19" r="5" fill="#E53E3E" />
          <text x="34" y="23" fontSize="10" fontWeight="700" fill="currentColor" className="fill-black dark:fill-white" fontFamily="monospace">
            HARARE
          </text>
          <path d="M82 19 H96" stroke="#E53E3E" strokeWidth="1.8" strokeDasharray="2 2" />
          <circle cx="106" cy="19" r="5" fill="#E53E3E" />
          <text x="118" y="23" fontSize="10" fontWeight="700" fill="currentColor" className="fill-black dark:fill-white" fontFamily="monospace">
            BULAWAYO
          </text>
          <path d="M176 19 H188" stroke="#E53E3E" strokeWidth="1.8" strokeDasharray="2 2" />
          <circle cx="198" cy="19" r="5" fill="#E53E3E" />
          <text x="210" y="23" fontSize="10" fontWeight="700" fill="currentColor" className="fill-black dark:fill-white" fontFamily="monospace">
            NATIONWIDE
          </text>
        </g>
      </svg>

      {/* Corner label */}
      <div className="mt-2 flex items-center justify-between font-typewriter text-[10px] uppercase tracking-[0.12em] text-black/50 dark:text-white/50">
        <span>Remote-ready across Zimbabwe</span>
        <span className="text-brand">● Live</span>
      </div>
    </div>
  )
}

/**
 * Card graphic 1: Work from anywhere / Wi-Fi globe over Zimbabwe
 */
export function RemoteGlobeArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('w-full', className)}
      role="img"
      aria-label="Remote work globe illustration"
    >
      <rect width="220" height="140" rx="12" className="fill-[#FFF5F5] dark:fill-white/[0.03]" />
      <circle cx="110" cy="74" r="44" className="stroke-black dark:stroke-white/75" strokeWidth="2.4" fill="white" />
      <ellipse cx="110" cy="74" rx="20" ry="44" className="stroke-black/50 dark:stroke-white/40" strokeWidth="1.8" />
      <ellipse cx="110" cy="74" rx="38" ry="18" className="stroke-black/50 dark:stroke-white/40" strokeWidth="1.8" />
      <path d="M66 74 H154" className="stroke-black/50 dark:stroke-white/40" strokeWidth="1.8" />
      {/* Zimbabwe highlight pin */}
      <circle cx="122" cy="86" r="6" fill="#E53E3E" />
      <circle cx="122" cy="86" r="13" stroke="#E53E3E" strokeWidth="2" opacity="0.45" />
      {/* Wi-Fi arcs */}
      <path d="M84 36 C98 22 122 22 136 36" stroke="#E53E3E" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M72 26 C94 6 126 6 148 26" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <rect x="24" y="108" width="64" height="20" rx="6" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/40" strokeWidth="1.6" />
      <text x="56" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="#E53E3E" fontFamily="monospace">
        REMOTE
      </text>
    </svg>
  )
}

/**
 * Card graphic 2: Direct WhatsApp + in-app chat matching
 */
export function WhatsAppChatArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('w-full', className)}
      role="img"
      aria-label="Direct WhatsApp and chat matching illustration"
    >
      <rect width="220" height="140" rx="12" className="fill-[#F0FDF4] dark:fill-white/[0.03]" />
      {/* Phone frame */}
      <rect
        x="74"
        y="14"
        width="72"
        height="112"
        rx="12"
        className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/75"
        strokeWidth="2.4"
      />
      <rect x="96" y="20" width="28" height="4" rx="2" className="fill-black/25 dark:fill-white/30" />
      {/* Bubble 1 */}
      <rect x="82" y="32" width="44" height="18" rx="6" fill="#25D366" opacity="0.22" />
      <rect x="87" y="38" width="28" height="5" rx="2.5" fill="#16A34A" />
      {/* Bubble 2 */}
      <rect x="94" y="56" width="44" height="18" rx="6" fill="#E53E3E" opacity="0.18" />
      <rect x="99" y="62" width="30" height="5" rx="2.5" fill="#E53E3E" />
      {/* Bubble 3 */}
      <rect x="82" y="80" width="50" height="18" rx="6" fill="#25D366" opacity="0.22" />
      <rect x="87" y="86" width="34" height="5" rx="2.5" fill="#16A34A" />
      {/* Send pill */}
      <rect x="84" y="106" width="52" height="12" rx="6" className="fill-black/10 dark:fill-white/10" />
      <circle cx="126" cy="112" r="4.5" fill="#E53E3E" />

      {/* Floating badge left */}
      <rect
        x="12"
        y="42"
        width="52"
        height="42"
        rx="10"
        className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/40"
        strokeWidth="2"
      />
      <path
        d="M38 54 C31 54 26 59 26 66 C26 69 27 71 28 73 L26 78 L32 76 C34 77 36 77 38 77 C45 77 50 72 50 66 C50 59 45 54 38 54 Z"
        fill="#25D366"
      />
      <text x="38" y="69" textAnchor="middle" fontSize="9" fontWeight="bold" fill="white">
        WA
      </text>

      {/* Floating badge right */}
      <rect
        x="156"
        y="54"
        width="52"
        height="42"
        rx="10"
        className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/40"
        strokeWidth="2"
      />
      <circle cx="182" cy="75" r="11" fill="#E53E3E" opacity="0.18" />
      <path d="M177 75 L180 78 L188 70" stroke="#E53E3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Card graphic 3: Flexible USD / ZiG local payments
 */
export function FlexiblePayArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('w-full', className)}
      role="img"
      aria-label="Flexible USD and ZiG payments illustration"
    >
      <rect width="220" height="140" rx="12" className="fill-[#FFFBEB] dark:fill-white/[0.03]" />
      {/* Card back */}
      <rect
        x="32"
        y="34"
        width="124"
        height="74"
        rx="10"
        transform="rotate(-7 32 34)"
        className="fill-white stroke-black dark:fill-[#202024] dark:stroke-white/50"
        strokeWidth="2.2"
      />
      {/* Card front */}
      <rect
        x="56"
        y="34"
        width="132"
        height="76"
        rx="12"
        className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/80"
        strokeWidth="2.6"
      />
      <rect x="56" y="48" width="132" height="16" fill="#E53E3E" />
      <text x="72" y="80" fontSize="15" fontWeight="800" fill="currentColor" className="fill-black dark:fill-white" fontFamily="monospace">
        USD · ZiG
      </text>
      <text x="72" y="97" fontSize="9" fill="#E53E3E" fontFamily="monospace" fontWeight="700">
        DIRECT AGREEMENT
      </text>
      {/* Coin badge */}
      <circle cx="170" cy="94" r="15" fill="#E53E3E" opacity="0.16" />
      <text x="170" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fill="#E53E3E" fontFamily="monospace">
        $
      </text>
    </svg>
  )
}

/**
 * Mini illustration for "For freelancers" workflow card
 */
export function FreelancerWorkflowArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 320 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('h-auto w-full', className)}
      role="img"
      aria-label="Freelancer profile to hired workflow"
    >
      <rect width="320" height="92" rx="12" className="fill-[#FFF5F5] dark:fill-white/[0.03]" />
      {/* Step 1: Profile */}
      <g transform="translate(18, 16)">
        <rect x="0" y="0" width="76" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <circle cx="38" cy="22" r="10" fill="#E53E3E" opacity="0.2" />
        <circle cx="38" cy="20" r="4.5" fill="#E53E3E" />
        <rect x="14" y="40" width="48" height="6" rx="3" className="fill-black/30 dark:fill-white/40" />
      </g>
      <path d="M102 46 H124" stroke="#E53E3E" strokeWidth="2.4" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M120 41 L126 46 L120 51" stroke="#E53E3E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 2: Verified */}
      <g transform="translate(132, 16)">
        <rect x="0" y="0" width="76" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <circle cx="38" cy="30" r="16" fill="#E53E3E" opacity="0.15" />
        <path d="M30 30 L36 36 L47 24" stroke="#E53E3E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M216 46 H238" stroke="#E53E3E" strokeWidth="2.4" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M234 41 L240 46 L234 51" stroke="#E53E3E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 3: Hired on WhatsApp */}
      <g transform="translate(246, 16)">
        <rect x="0" y="0" width="58" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <circle cx="29" cy="30" r="14" fill="#25D366" opacity="0.25" />
        <path d="M29 21 C23 21 19 25 19 31 C19 33 20 35 21 37 L19 41 L24 39 C25.5 40 27 40 29 40 C35 40 39 36 39 31 C39 25 35 21 29 21 Z" fill="#25D366" />
      </g>
    </svg>
  )
}

/**
 * Mini illustration for "For clients" workflow card
 */
export function ClientWorkflowArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 320 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx('h-auto w-full', className)}
      role="img"
      aria-label="Client posting job and reviewing proposals workflow"
    >
      <rect width="320" height="92" rx="12" className="fill-[#F0F9FF] dark:fill-white/[0.03]" />
      {/* Step 1: Post job */}
      <g transform="translate(18, 16)">
        <rect x="0" y="0" width="76" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <rect x="14" y="14" width="48" height="8" rx="4" fill="#E53E3E" opacity="0.35" />
        <rect x="14" y="28" width="48" height="6" rx="3" className="fill-black/25 dark:fill-white/30" />
        <rect x="14" y="40" width="32" height="6" rx="3" className="fill-black/20 dark:fill-white/20" />
      </g>
      <path d="M102 46 H124" stroke="#3B82F6" strokeWidth="2.4" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M120 41 L126 46 L120 51" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 2: Review talent */}
      <g transform="translate(132, 16)">
        <rect x="0" y="0" width="76" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <circle cx="26" cy="24" r="8" fill="#3B82F6" opacity="0.25" />
        <circle cx="26" cy="22" r="3.5" fill="#3B82F6" />
        <rect x="40" y="20" width="24" height="5" rx="2.5" className="fill-black/30 dark:fill-white/40" />
        <rect x="40" y="30" width="18" height="4" rx="2" className="fill-black/20 dark:fill-white/25" />
        <rect x="14" y="42" width="48" height="8" rx="4" fill="#3B82F6" opacity="0.18" />
      </g>
      <path d="M216 46 H238" stroke="#3B82F6" strokeWidth="2.4" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M234 41 L240 46 L234 51" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 3: Work done */}
      <g transform="translate(246, 16)">
        <rect x="0" y="0" width="58" height="60" rx="8" className="fill-white stroke-black dark:fill-[#18181B] dark:stroke-white/60" strokeWidth="2" />
        <circle cx="29" cy="30" r="15" fill="#E53E3E" opacity="0.16" />
        <path d="M22 30 L27 35 L37 24" stroke="#E53E3E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
