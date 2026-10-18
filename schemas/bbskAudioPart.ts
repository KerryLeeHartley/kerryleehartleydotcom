import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'bbskAudioPart',
  title: 'BBSK Audio Part',
  type: 'document',
  fields: [
    defineField({
      name: 'partNumber',
      title: 'Part Number',
      type: 'number',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'chapter',
      title: 'Chapter',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'audioFile',
      title: 'Audio File',
      type: 'file',
      options: { accept: 'audio/mpeg' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'durationSeconds',
      title: 'Length (seconds)',
      type: 'number',
      description: 'Read from the audio file when it was uploaded. Used for the lesson length on the course page.',
      readOnly: true,
    }),
    defineField({
      name: 'transcript',
      title: 'Transcript',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [],
          },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Part Number',
      name: 'partNumberAsc',
      by: [{ field: 'partNumber', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', partNumber: 'partNumber', subtitle: 'chapter' },
    prepare: ({ title, partNumber, subtitle }) => ({
      title: `${partNumber}. ${title}`,
      subtitle,
    }),
  },
})
