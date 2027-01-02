'use client'

import { useEffect, useRef, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { signUp, useSession } from '@/lib/auth-client'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'

function safeRedirect(raw: string | null): string {
  if (!raw) return '/dashboard'
  if (!raw.startsWith('/')) return '/dashboard'
  if (raw.startsWith('//')) return '/dashboard'
  return raw
}

function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialRole = searchParams.get('role') === 'client' ? 'client' : 'freelancer'
  const redirectUrl = safeRedirect(searchParams.get('redirect'))

  const { data: session, isPending } = useSession()
  const [role, setRole] = useState<'freelancer' | 'client'>(initialRole)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const redirectedRef = useRef(false)

  useEffect(() => {
    if (!isPending && session && !redirectedRef.current) {
      redirectedRef.current = true
      router.replace(redirectUrl)
    }
  }, [session, isPending, router, redirectUrl])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error: authError } = await signUp.email({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      role: role,
    } as any)

    if (authError) {
      setError(authError.message || 'Failed to sign up')
      setLoading(false)
    } else {
      redirectedRef.current = true
      router.push(redirectUrl)
      router.refresh()
    }
  }

  const loginHref =
    redirectUrl !== '/dashboard' ? `/login?redirect=${encodeURIComponent(redirectUrl)}` : '/login'

  return (
    <div className="glass-strong w-full max-w-md space-y-8 rounded-3xl p-6 shadow-glass sm:p-8">
      <div className="text-center">
        <Logo className="mx-auto justify-center" />
        <h2 className="mt-6 font-display text-2xl text-gray-900 dark:text-white">
          Create an account
        </h2>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Join Umsebenzi Hub today.
        </p>
      </div>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        {error && (
          <div className="rounded-xl bg-red-50 p-3 font-typewriter text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="flex gap-2 rounded-xl bg-gray-100/50 p-1 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setRole('freelancer')}
            className={`flex-1 rounded-lg py-2.5 font-typewriter text-sm font-medium transition ${
              role === 'freelancer'
                ? 'bg-white text-gray-900 shadow dark:bg-[#121212] dark:text-white'
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'
            }`}
          >
            I want to work
          </button>
          <button
            type="button"
            onClick={() => setRole('client')}
            className={`flex-1 rounded-lg py-2.5 font-typewriter text-sm font-medium transition ${
              role === 'client'
                ? 'bg-white text-gray-900 shadow dark:bg-[#121212] dark:text-white'
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400'
            }`}
          >
            I want to hire
          </button>
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Full name
          </label>
          <input
            type="text"
            required
            autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="glass-input mt-1 h-11 w-full rounded-xl px-4 font-typewriter text-base text-gray-900 focus:outline-none sm:text-sm dark:text-white"
            placeholder="Tapiwa Moyo"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Email address
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="glass-input mt-1 h-11 w-full rounded-xl px-4 font-typewriter text-base text-gray-900 focus:outline-none sm:text-sm dark:text-white"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="font-typewriter text-sm font-medium text-gray-700 dark:text-gray-300">
            Password
          </label>
          <input
            type="password"
            required
            autoComplete="new-password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="glass-input mt-1 h-11 w-full rounded-xl px-4 font-typewriter text-base text-gray-900 focus:outline-none sm:text-sm dark:text-white"
            placeholder="Choose a password"
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="text-center font-typewriter text-sm text-gray-500 dark:text-gray-400">
        Already have an account?{' '}
        <Link href={loginHref} className="font-medium text-brand hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}

export default function SignupPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4 py-10 sm:py-12">
      <Suspense
        fallback={
          <div className="h-[500px] w-full max-w-md animate-pulse rounded-3xl bg-gray-200 dark:bg-white/10" />
        }
      >
        <SignupForm />
      </Suspense>
    </div>
  )
}
