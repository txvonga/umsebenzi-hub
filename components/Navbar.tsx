'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Logo } from './Logo'
import { Icon } from './icons'
import { LinkButton, Button } from './ui/Button'
import { ThemeToggle } from './ThemeToggle'
import { useSession, signOut } from '@/lib/auth-client'

const ALL_LINKS = [
  { href: '/freelancers', label: 'Find talent', clientOnly: true },
  { href: '/jobs', label: 'Find work', clientOnly: false },
  { href: '/about', label: 'About', clientOnly: false },
  { href: '/faq', label: 'FAQ', clientOnly: false },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { data: session, isPending } = useSession()
  const [isAdmin, setIsAdmin] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifCount, setNotifCount] = useState(0)

  const role = (session?.user as { role?: string } | undefined)?.role
  const isClient = role === 'client' || role === 'admin' || isAdmin

  const navLinks = ALL_LINKS.filter((l) => !l.clientOnly || isClient)

  useEffect(() => {
    if (session?.user?.id) {
      fetch('/api/check-admin')
        .then((res) => res.json())
        .then((data) => setIsAdmin(data.isAdmin))
        .catch(() => setIsAdmin(false))

      const fetchCounts = () => {
        fetch('/api/messages/unread')
          .then((res) => res.json())
          .then((data) => setUnreadCount(data.count))
          .catch(console.error)
        fetch('/api/notifications/unread')
          .then((res) => res.json())
          .then((data) => setNotifCount(data.count))
          .catch(console.error)
      }

      fetchCounts()
      const interval = setInterval(fetchCounts, 30000)
      return () => clearInterval(interval)
    } else {
      setIsAdmin(false)
      setUnreadCount(0)
      setNotifCount(0)
    }
  }, [session])

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/60 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-white/5 dark:bg-[#08080A]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 font-typewriter text-sm text-gray-600 transition-all duration-150 hover:bg-black/[0.04] hover:text-gray-900 dark:text-white/70 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-gray-200/50 dark:bg-white/10" />
          ) : session ? (
            <>
              {isAdmin && (
                <LinkButton
                  href="/admin"
                  variant="secondary"
                  size="sm"
                  className="border-brand/25 bg-brand/5 text-brand hover:border-brand/40 hover:text-brand"
                >
                  Admin
                </LinkButton>
              )}
              <LinkButton
                href="/dashboard/notifications"
                variant="ghost"
                size="sm"
                className="relative"
              >
                <Icon name="alert" size={18} />
                {notifCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-[#08080A]">
                    {notifCount > 9 ? '9+' : notifCount}
                  </span>
                )}
              </LinkButton>
              <LinkButton href="/dashboard/messages" variant="ghost" size="sm" className="relative">
                <Icon name="message-square" size={18} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-[#08080A]">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </LinkButton>
              <LinkButton href="/dashboard" variant="ghost" size="sm">
                Dashboard
              </LinkButton>
              <Button
                variant="secondary"
                size="sm"
                onClick={async () => {
                  await signOut()
                  window.location.href = '/'
                }}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <LinkButton href="/login" variant="ghost" size="sm">
                Log in
              </LinkButton>
              <LinkButton href="/signup" variant="primary" size="sm">
                Sign up
              </LinkButton>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100/50 dark:text-white dark:hover:bg-white/10"
          >
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-gray-200/60 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#08080A]/95 md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-typewriter text-base text-gray-700 transition-colors hover:bg-gray-100/50 dark:text-white/70 dark:hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-gray-200/60 pt-4 dark:border-white/10">
              {session ? (
                <>
                  {isAdmin && (
                    <LinkButton href="/admin" variant="secondary" onClick={() => setOpen(false)}>
                      Admin Dashboard
                    </LinkButton>
                  )}
                  <LinkButton
                    href="/dashboard/notifications"
                    variant="ghost"
                    onClick={() => setOpen(false)}
                    className="justify-between"
                  >
                    <span>Notifications</span>
                    {notifCount > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                        {notifCount}
                      </span>
                    )}
                  </LinkButton>
                  <LinkButton
                    href="/dashboard/messages"
                    variant="ghost"
                    onClick={() => setOpen(false)}
                    className="justify-between"
                  >
                    <span>Messages</span>
                    {unreadCount > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </LinkButton>
                  <LinkButton href="/dashboard" onClick={() => setOpen(false)}>
                    Dashboard
                  </LinkButton>
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      await signOut()
                      setOpen(false)
                      window.location.href = '/'
                    }}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <LinkButton href="/login" variant="ghost" onClick={() => setOpen(false)}>
                    Log in
                  </LinkButton>
                  <LinkButton href="/signup" variant="primary" onClick={() => setOpen(false)}>
                    Sign up
                  </LinkButton>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
