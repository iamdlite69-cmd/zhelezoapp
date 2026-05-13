import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-sans",
})
const geistMono = Geist_Mono({ 
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: 'Железоапп - Оборудование как услуга для стартапов',
  description: 'Платформа лизинга компьютерной техники и IoT-оборудования по подписке для стартапов. AI агенты, мониторинг, управление парком устройств. CAPEX в OPEX.',
  keywords: ['лизинг компьютеров', 'оборудование как услуга', 'HaaS', 'IoT', 'стартапы', 'биоэкономика', 'агродроны', 'AI агенты'],
  authors: [{ name: 'Железоапп' }],
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d9488',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: { locale?: string }
}>) {
  const lang = params.locale === "en" ? "en" : "ru"

  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
