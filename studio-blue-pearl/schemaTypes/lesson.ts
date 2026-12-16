// /schemas/lesson.ts
import { defineType, defineField } from "sanity";

export default defineType({
  name: "lesson",
  title: "Lesson",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(150),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "video",
      title: "Video",
      type: "file",
      options: {
        accept: "video/*",
      },
      description: "Upload lesson video",
    }),

    // references
    defineField({
      name: "role",
      title: "Role",
      type: "reference",
      to: [{ type: "role" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "level",
      title: "Level",
      type: "reference",
      to: [{ type: "level" }],
      validation: (Rule) => Rule.required(),
    }),

    // category
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "e.g. Ocean, Wildfire",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Position in the map",
    }),

    // add badge on completion
    defineField({
      name: "badge",
      title: "Badge awarded on completion",
      type: "reference",
      to: [{ type: "badge" }],
      description: "Select which badge a user should get after completing this lesson",
    }),

  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "thumbnail",
    },
  },
});
