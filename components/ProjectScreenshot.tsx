import Image from 'next/image'
import type { Project } from '@/lib/projects'

export function ProjectScreenshot({ project, sizes, className = '', priority = false }: {
  project: Project
  sizes: string
  className?: string
  priority?: boolean
}) {
  const main = project.screenshot || {
    src: project.imgLight,
    alt: project.imageAlt,
    width: project.imgLight.width,
    height: project.imgLight.height,
    blurDataURL: undefined,
  }
  const dark = project.darkScreenshot

  return (
    <>
      <Image src={main.src} alt={main.alt} width={main.width} height={main.height} sizes={sizes}
        className={`${className}${dark ? ' dark:hidden' : ''}`} priority={priority}
        placeholder={main.blurDataURL ? 'blur' : 'empty'} blurDataURL={main.blurDataURL} />
      {dark && <Image src={dark.src} alt={dark.alt} width={dark.width} height={dark.height} sizes={sizes}
        className={`${className} hidden dark:block`} priority={priority}
        placeholder={dark.blurDataURL ? 'blur' : 'empty'} blurDataURL={dark.blurDataURL} />}
    </>
  )
}
