import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import { structure } from './sanity/structure'

export default defineConfig({
  name: 'default',
  title: 'Abdulrahman Portfolio',
  basePath: '/studio',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '1jj2a0lu',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
    templates: previous => [
      ...previous.filter(template => template.schemaType !== 'projectMedia'),
      {
        id: 'project-media',
        title: 'Project screenshots',
        schemaType: 'projectMedia',
        parameters: [{ name: 'projectSlug', title: 'Project', type: 'string' }],
        value: ({ projectSlug }: { projectSlug: string }) => ({ projectSlug }),
      },
    ],
  },
  document: {
    // Profile and project media are edited through their controlled Studio entries.
    newDocumentOptions: previous => previous.filter(option => !['projectMedia', 'project-media', 'profile'].includes(option.templateId)),
    actions: (previous, context) => ['projectMedia', 'profile'].includes(context.schemaType)
      ? previous.filter(action => action.action !== 'duplicate')
      : previous,
  },
})
