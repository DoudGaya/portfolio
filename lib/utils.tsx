import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { FaLaravel } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { SiVercel } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { GrNode } from "react-icons/gr";
import { FaPython } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { SiFastapi } from "react-icons/si";
import { SiPrisma } from "react-icons/si";
import {FaLinkedinIn} from 'react-icons/fa'
import {AiOutlineGithub} from 'react-icons/ai'
import { RiTwitterXFill } from 'react-icons/ri'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const socials = [
  {
    name: "Github",
    link: "https://github.com/doudgaya",
    icon: <AiOutlineGithub className="" />,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/abdulrahman-dauda-b65526137/",
    icon: <FaLinkedinIn className="" />,
  },
  {
    name: "X",
    link: "https://twitter.com/doudgaya",
    icon: <RiTwitterXFill className="" />,
  }
]

export { projects } from './projects'

export const techStack = [
  {
    id: 1,
    title: 'Node JS',
    url: 'https://nodejs.org',
    icon: <GrNode className=""size={18} />
  },
  {
    id: 2,
    title: 'Python',
    url: 'https://python.org',
    icon: <FaPython className=""size={18} />
  },
  {
    id: 3,
    title: 'TypeScript',
    url: 'https://www.typescriptlang.org/',
    icon: <SiTypescript className=""size={18} />
  },
  {
    id: 4,
    title: 'React',
    url: 'https://react.dev',
    icon: <FaReact className=""size={18} />
  },
  {
    id: 5,
    title: 'Next JS',
    url: 'https://nextjs.org',
    icon: <TbBrandNextjs className=""size={18} />
  },
  {
    id: 6,
    title: 'TailwindCSS',
    url:' https://tailwindcss.com',
    icon: <SiTailwindcss className=""size={18} />
  },
  {
    id: 7,
    title: 'FastAPI',
    url: 'https://fastapi.tiangolo.com/',
    icon: <SiFastapi className=""size={18} />
  },
  {
    id: 9,
    title: 'Vercel',
    url: 'http://aws.amazon.com/',
    icon: <SiVercel className=""size={18} />
  },
  {
    id: 10,
    title: 'Laravel',
    url: 'https://laravel.com',
    icon: <FaLaravel size={18} />
  },
  {
    id: 11,
    title: 'Prisma',
    url: 'https://www.prisma.io/',
    icon: <SiPrisma size={18} />
  }
  
]
