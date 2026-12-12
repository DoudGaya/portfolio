import { defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons'

export default defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'photo',
      title: 'Profile photo',
      description: 'Upload your photo for the About page. Use the crop and focal point controls to frame your portrait, then publish your changes.',
      type: 'image',
      options: { hotspot: true },
      validation: rule => rule.assetRequired(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Photo description (optional)',
          description: 'Your name is used if you leave this empty.',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    select: { media: 'photo' },
    prepare({ media }) { return { title: 'My profile', subtitle: 'Profile photo', media } },
  },
})
