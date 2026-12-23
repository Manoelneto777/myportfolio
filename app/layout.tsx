import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { Lato } from 'next/font/google'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { site } from '@/data/site'
import './globals.css'

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: '700',
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Portfólio`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: `${site.name} | ${site.role}`,
    description: site.description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={lato.variable}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
