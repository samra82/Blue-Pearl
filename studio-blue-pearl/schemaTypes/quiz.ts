// schemas/quiz.ts
import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'quiz',
  title: 'Quiz',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Quiz Title',
      type: 'string',
    }),
    defineField({
      name: 'lesson',
      title: 'Related Lesson',
      type: 'reference',
      to: [{ type: 'lesson' }],
    }),
    defineField({
      name: 'questions',
      title: 'Questions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', type: 'string', title: 'Question' },
            { name: 'correctOption', type: 'string', title: 'Correct Option' },
            { name: 'wrongOption', type: 'string', title: 'Wrong Option' },
            { name: 'explanationCorrect', type: 'text', title: 'Explanation Correct' },
            { name: 'explanationWrong', type: 'text', title: 'Explanation Wrong' },
          ],
        },
      ],
    }),
  ],
})
