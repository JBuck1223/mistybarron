import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Misty Barron | Stories That Shape How You Think, Feel, and Grow',
  description:
    'Children\'s books and personal development tools that blend imagination, mindset, and emotional strength. By author Misty Barron.',
  keywords: [
    'children\'s books',
    'mindset',
    'personal development',
    'Misty Barron',
    'confidence for kids',
    'emotional intelligence',
    'manifestation',
  ],
  openGraph: {
    title: 'Misty Barron | Stories That Shape How You Think, Feel, and Grow',
    description:
      'Children\'s books and mindset tools that blend imagination, emotional strength, and intentional thinking.',
    type: 'website',
    url: 'https://mistybarron.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full bg-mb-cream text-mb-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
