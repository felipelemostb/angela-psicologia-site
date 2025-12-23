import type { Metadata } from 'next'
import './globals.css'
import { Manrope, Playfair_Display } from 'next/font/google'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-body', weight: ['300','400','500'] })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', weight: ['400','500','600'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.seusitepsicologa.com'),
  title: {
    default: 'Cuidado e acolhimento em psicoterapia',
    template: '%s • Psicologia Clínica',
  },
  description:
    'Um espaço seguro e acolhedor para falar sobre o que sente. Terapia com abordagem humana, ética e cuidadosa.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.seusitepsicologa.com',
    title: 'Cuidado e acolhimento em psicoterapia',
    description: 'Um espaço seguro e acolhedor para falar sobre o que sente.',
    siteName: 'Psicologia Clínica',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="bg-sand-50 text-ink-800 antialiased font-body selection:bg-mist-200 selection:text-ink-900 sunflower-bg">
        {children}
      </body>
    </html>
  )
}
