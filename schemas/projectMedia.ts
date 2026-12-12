import { defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons'
import { projectCatalog } from '../lib/project-catalog'

export default defineType({
  name: 'projectMedia',
  title: 'Project screenshots',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'projectSlug',
      title: 'Project',
      type: 'string',
      hidden: true,
      readOnly: true,
      validation: rule => rule.required().custom(value => !value || projectCatalog.some(project => project.slug === value) || 'Unknown project.'),
    }),
    defineField({
      name: 'screenshot',
      title: 'Screenshot',
      description: 'Upload the main screenshot for this project. It appears in the project collection and on the project’s page after publishing.',
      type: 'image',
      options: { hotspot: true },
      validation: rule => rule.required().assetRequired(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Image description',
          description: 'Briefly describe what the screenshot shows. This helps accessibility and search engines.',
          type: 'string',
          validation: rule => rule.required().custom(value => !value || value.trim().length > 0 || 'Describe what the screenshot shows.'),
        }),
      ],
    }),
    defineField({
      name: 'darkScreenshot',
      title: 'Dark mode screenshot (optional)',
      description: 'Upload an alternative for dark mode, or leave this empty to use the main screenshot in both themes.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Image description (optional)',
          description: 'If left empty, the main screenshot’s description is used.',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    select: { projectSlug: 'projectSlug', media: 'screenshot' },
    prepare({ projectSlug, media }) {
      return { title: projectCatalog.find(project => project.slug === projectSlug)?.name || 'Project screenshots', subtitle: 'Screenshots', media }
    },
  },
})
