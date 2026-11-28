import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'rfpPage',
  title: 'RFP Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 8,
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'rfpSection',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string' }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 6 }),
            defineField({
              name: 'bullets',
              title: 'Bullets',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
            defineField({
              name: 'afterBullets',
              title: 'Text after bullets',
              type: 'text',
              rows: 3,
            }),
          ],
          preview: { select: { title: 'heading' } },
        }),
      ],
    }),
    defineField({
      name: 'deadlineNote',
      title: 'Deadline note',
      type: 'string',
    }),
    defineField({
      name: 'formUrl',
      title: 'Proposal form link',
      type: 'url',
    }),
    defineField({
      name: 'formButtonLabel',
      title: 'Form button label',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
    },
  },
})
