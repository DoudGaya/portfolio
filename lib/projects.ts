import type { StaticImageData } from 'next/image'
import type { ProjectSlug } from './project-catalog'
import stablebricks from '@/public/stb.png'
import metrohuts from '@/public/metrohuts.png'
import jigawa from '@/public/jictde.png'
import ccsa from '@/public/ccsa.png'
import nillarLight from '@/public/nillar_light.png'
import nillarDark from '@/public/nillar_dark.png'
import npm from '@/public/npm.png'

export type ProjectCategory = 'Software & payments' | 'Real estate' | 'Public sector' | 'Developer tools' | 'Research'

export interface ProjectScreenshot {
  src: string
  alt: string
  width: number
  height: number
  blurDataURL?: string
}

export interface Project {
  id: string
  slug: ProjectSlug
  name: string
  category: ProjectCategory
  description: string
  longDescription: string
  impact: string
  challenge: string
  approach: string
  techStack: string[]
  url: string
  imgLight: StaticImageData
  imgDark: StaticImageData
  imageAlt: string
  featured?: boolean
  screenshot?: ProjectScreenshot
  darkScreenshot?: ProjectScreenshot
}

export const projects: Project[] = [
  {
    id: '5', slug: 'nillar', name: 'Nillar', category: 'Software & payments',
    description: 'Useful technology. Better possibilities.',
    longDescription: 'A software and technology company connecting payments, business automation, identity solutions, messaging, and practical training. NillarPay brings digital wallets, transfers, and everyday payments into that wider ecosystem.',
    impact: 'Bringing financial tools and everyday business operations into a connected technology ecosystem.',
    challenge: 'Businesses need more than isolated tools. Payments, customer onboarding, communication, and day-to-day workflows need to work together.',
    approach: 'Build a software company around practical business needs, with NillarPay for payments and complementary solutions for automation, identity, messaging, and learning.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    url: 'https://nillar.com', imgLight: nillarLight, imgDark: nillarDark,
    imageAlt: 'Nillar software and business solutions', featured: true,
  },
  {
    id: '1', slug: 'stablebricks', name: 'Stablebricks', category: 'Real estate',
    description: 'Opening the door to property investment.',
    longDescription: 'A real estate investment platform built around fractional property ownership and crowdfunded property investments in Nigeria.',
    impact: 'Creating a digital route to property investment through fractional ownership.',
    challenge: 'Traditional property investment can be difficult to access. People need a clearer way to discover opportunities and understand how to participate.',
    approach: 'Bring property investment opportunities into an accessible web experience, connecting the investment model with a clear product interface.',
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    url: 'https://stablebricks.com', imgLight: stablebricks, imgDark: stablebricks,
    imageAlt: 'Stablebricks property investment platform homepage', featured: true,
  },
  {
    id: '3', slug: 'jigawa-ict', name: 'Jigawa ICT & Digital Economy', category: 'Public sector',
    description: 'Public services, with people at the centre.',
    longDescription: 'The official digital platform for Jigawa State ICT and Digital Economy, connecting the office’s public information, digital initiatives, and government service ecosystem.',
    impact: 'Making government digital initiatives and service information easier to discover.',
    challenge: 'Public institutions need a clear digital front door: a place where citizens, businesses, and partners can find trusted information and connected services.',
    approach: 'Create an official platform that communicates the state’s digital priorities and provides a structured path to programmes, public information, and government services.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
    url: 'https://ict.jg.gov.ng/', imgLight: jigawa, imgDark: jigawa,
    imageAlt: 'Jigawa State ICT and Digital Economy government portal', featured: true,
  },
  {
    id: '2', slug: 'metrohuts', name: 'MetroHuts', category: 'Real estate',
    description: 'A clearer path to finding a home.',
    longDescription: 'A property discovery platform connecting home seekers with real estate listings in Nigeria through a straightforward browsing experience.',
    impact: 'Helping people discover properties and take the next step in their home search.',
    challenge: 'Finding a home means navigating many options. Property information needs to be easy to browse, understand, and act on.',
    approach: 'Build a property listings experience with clear presentation and a direct path from discovering a property to making an enquiry.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    url: 'https://metrohuts.com', imgLight: metrohuts, imgDark: metrohuts,
    imageAlt: 'MetroHuts property listings and home discovery website',
  },
  {
    id: '6', slug: 'npm-packager', name: 'NPM-Packager AI', category: 'Developer tools',
    description: 'Less setup. More building.',
    longDescription: 'An AI-assisted tool for creating, documenting, and publishing NPM packages, with integrations for NPM and GitHub.',
    impact: 'Reducing the repetitive work between a package idea and a published developer tool.',
    challenge: 'Publishing a useful package involves more than writing code. Setup, documentation, and release workflows can slow down small ideas.',
    approach: 'Bring AI-assisted package generation, documentation, and publishing into one workflow, connecting development with NPM and GitHub.',
    techStack: ['Next.js', 'TypeScript', 'AI', 'NPM API', 'GitHub API'],
    url: 'https://npm.doudgaya.xyz', imgLight: npm, imgDark: npm,
    imageAlt: 'NPM-Packager AI package creation and publishing platform',
  },
  {
    id: '4', slug: 'ccsa-cosmopolitan', name: 'CCSA Cosmopolitan', category: 'Research',
    description: 'A digital home for agricultural research.',
    longDescription: 'A web platform for Cosmopolitan University’s agricultural research centre, supporting the communication of its research and innovation work.',
    impact: 'Giving agricultural research and innovation a more accessible public presence.',
    challenge: 'Research organisations need a clear way to share their work and help people discover their purpose and areas of focus.',
    approach: 'Build a dedicated digital presence for the centre, with an emphasis on communicating its agricultural research and development work.',
    techStack: ['React', 'Next.js', 'TypeScript', 'GraphQL'],
    url: 'https://ccsa.cosmopolitan.edu.ng', imgLight: ccsa, imgDark: ccsa,
    imageAlt: 'CCSA Cosmopolitan agricultural research centre website',
  },
]
