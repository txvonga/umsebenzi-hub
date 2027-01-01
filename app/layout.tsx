import type { Metadata } from 'next'
import { Inter, Special_Elite, Courier_Prime } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PageTransition } from '@/components/motion/PageTransition'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const specialElite = Special_Elite({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-typewriter-display',
  display: 'swap',
})

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-typewriter-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Umsebenzi Hub — Zimbabwe Freelancers & Jobs',
  description:
    'Find trusted freelancers and real jobs across Zimbabwe. Built for local talent, powered by the community.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${specialElite.variable} ${courierPrime.variable}`}
    >
      <body className="min-h-screen bg-white text-black font-typewriter antialiased dark:bg-neutral-950 dark:text-white">
        <Navbar />
        <PageTransition>
          <main className="pt-20">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
