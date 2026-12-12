import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { jsonLd, site } from '@/lib/site'
import './globals.css'
import './portfolio.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Founder & Technologist`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  applicationName: site.name,
  openGraph: {
    title: `${site.name} — Founder & Technologist`, description: site.description,
    siteName: site.name, type: 'website', locale: 'en_NG',
    images: [{ url: '/og', width: 1200, height: 630, alt: `${site.name} — Founder & Technologist` }],
  },
  twitter: { card: 'summary_large_image', creator: '@doudgaya', images: ['/og'] },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } } : {}),
}

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f8f7f4' }, { media: '(prefers-color-scheme: dark)', color: '#151515' }],
  colorScheme: 'light dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', '@id': `${site.url}/#person`, name: site.name,
        alternateName: ['Abdulrahman Gaya', 'doudgaya'], url: site.url,
        jobTitle: 'Founder & Technologist', description: site.description,
        sameAs: site.socials.map(social => social.url),
        knowsAbout: ['Software development', 'Financial technology', 'Digital public infrastructure', 'Product development'],
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, description: site.description, publisher: { '@id': `${site.url}/#person` }, inLanguage: 'en' },
    ],
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Navbar />
          <div id="main-content" tabIndex={-1}>{children}</div>
          <Footer />
          <Analytics />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
        </ThemeProvider>
      </body>
    </html>
  )
}
