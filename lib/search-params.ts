// lib/search-params.ts
export const FREELANCER_SORTS = ['recommended', 'newest', 'price_asc', 'price_desc'] as const
export const JOB_SORTS = ['newest', 'oldest', 'budget_desc', 'budget_asc'] as const
export const WORK_MODES = ['remote', 'hybrid', 'on_site'] as const
export const BUDGET_TYPES = ['fixed', 'hourly', 'daily', 'monthly'] as const
export const AVAILABILITIES = ['available', 'busy', 'unavailable'] as const
export const JOB_TYPES = [
  'freelance_project',
  'part_time',
  'full_time',
  'contract',
  'internship',
] as const

export type FreelancerSort = (typeof FREELANCER_SORTS)[number]
export type JobSort = (typeof JOB_SORTS)[number]
export type WorkMode = (typeof WORK_MODES)[number]
export type BudgetType = (typeof BUDGET_TYPES)[number]
export type Availability = (typeof AVAILABILITIES)[number]
export type JobType = (typeof JOB_TYPES)[number]

export type FreelancerFilters = {
  q?: string
  category?: string
  skills: string[]
  city?: string
  availability?: Availability
  work_mode?: WorkMode
  sort: FreelancerSort
  page: number
}

export type JobFilters = {
  q?: string
  category?: string
  jobType?: JobType
  mode?: WorkMode
  budget_type?: BudgetType
  city?: string
  sort: JobSort
  page: number
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
const trimmed = (v: string | string[] | undefined) => {
  const s = one(v)?.trim()
  return s ? s : undefined
}
const int = (v: string | string[] | undefined, fallback: number, min = 1) => {
  const n = Number(one(v))
  return Number.isFinite(n) && n >= min ? Math.floor(n) : fallback
}
const csv = (v: string | string[] | undefined) =>
  (one(v) ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12)

const oneOf = <T extends string>(
  v: string | string[] | undefined,
  allowed: readonly T[],
  fallback: T
): T => {
  const s = one(v)
  return s && (allowed as readonly string[]).includes(s) ? (s as T) : fallback
}

const optionalOneOf = <T extends string>(
  v: string | string[] | undefined,
  allowed: readonly T[]
): T | undefined => {
  const s = one(v)
  return s && (allowed as readonly string[]).includes(s) ? (s as T) : undefined
}

export function parseFreelancerFilters(
  sp: Record<string, string | string[] | undefined>
): FreelancerFilters {
  return {
    q: trimmed(sp.q),
    category: trimmed(sp.category),
    skills: csv(sp.skills),
    city: trimmed(sp.city),
    availability: optionalOneOf(sp.availability, AVAILABILITIES),
    work_mode: optionalOneOf(sp.work_mode, WORK_MODES),
    sort: oneOf(sp.sort, FREELANCER_SORTS, 'recommended'),
    page: int(sp.page, 1),
  }
}

export function parseJobFilters(
  sp: Record<string, string | string[] | undefined>
): JobFilters {
  return {
    q: trimmed(sp.q),
    category: trimmed(sp.category),
    jobType: optionalOneOf(sp.job_type, JOB_TYPES),
    mode: optionalOneOf(sp.mode, WORK_MODES),
    budget_type: optionalOneOf(sp.budget_type, BUDGET_TYPES),
    city: trimmed(sp.city),
    sort: oneOf(sp.sort, JOB_SORTS, 'newest'),
    page: int(sp.page, 1),
  }
}

const KEY_MAP: Record<string, string> = { jobType: 'job_type' }

export function toSearchParams(f: FreelancerFilters | JobFilters): string {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(f)) {
    if (v == null || v === '' || (Array.isArray(v) && v.length === 0)) continue
    if (k === 'page' && v === 1) continue
    p.set(KEY_MAP[k] ?? k, Array.isArray(v) ? v.join(',') : String(v))
  }
  return p.toString()
}
