import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', display: 'swap' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'i love you, my love.',
  description: 'A little love letter, made just for you.',
  icons: {
    icon: [
      {
        url: '/cjeyy.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/cjeyy.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/cjeyy.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/cjeyy.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fbf5f2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
