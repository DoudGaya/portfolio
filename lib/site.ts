import type { Metadata } from 'next'

export const site = {
  name: 'Abdulrahman Dauda Gaya',
  shortName: 'Abdulrahman Gaya',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://doudgaya.xyz').replace(/\/$/, ''),
  email: 'doudgaya@gmail.com',
  description: 'Founder and technologist in Nigeria, building useful software, payment solutions, and digital public infrastructure. Explore my projects, approach, and writing.',
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abdulrahman-dauda-b65526137/' },
    { name: 'GitHub', url: 'https://github.com/doudgaya' },
    { name: 'X', url: 'https://twitter.com/doudgaya' },
  ],
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${site.url}${path}`
  const image = `${site.url}/og?${new URLSearchParams({ title, description })}`
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`, description, url,
      siteName: site.name, type: 'website', locale: 'en_NG',
      images: [{ url: image, width: 1200, height: 630, alt: `${title} — ${site.name}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image], creator: '@doudgaya' },
  }
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
