import type {StructureResolver} from 'sanity/structure'
import { ImageIcon, UserIcon } from '@sanity/icons'
import { projectCatalog } from '../lib/project-catalog'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio')
    .items([
      S.listItem()
        .id('profile')
        .title('Profile')
        .icon(UserIcon)
        .child(S.document().schemaType('profile').documentId('profile').title('Profile')),
      S.listItem()
        .id('projects')
        .title('Projects')
        .icon(ImageIcon)
        .child(
          S.list()
            .title('Project screenshots')
            .items(projectCatalog.map(project =>
              S.listItem()
                .id(project.slug)
                .title(project.name)
                .icon(ImageIcon)
                .child(
                  S.document()
                    .schemaType('projectMedia')
                    .documentId(project.mediaDocumentId)
                    .title(project.name)
                    .initialValueTemplate('project-media', { projectSlug: project.slug }),
                ),
            )),
        ),
      S.divider(),
      S.documentTypeListItem('post').title('Posts'),
      S.documentTypeListItem('author').title('Authors'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['post', 'author', 'projectMedia', 'profile'].includes(item.getId()!),
      ),
    ])
