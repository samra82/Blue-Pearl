// lib/queries.ts
import { groq } from "next-sanity";

export const rolesQuery = groq`*[_type == "role"] | order(order asc, title asc) {
  _id,
  title,
  description,
  "slug": slug.current,
  "imageUrl": image.asset->url
}`;

export const allLevelsQuery = `
*[_type == "level"] | order(order asc) {
  _id,
  title,
  description,
  ageRange,
  "slug": slug.current,
  "imageUrl": image.asset->url
}`;

// fetch all lessons
export const allLessonsQuery = `
*[_type == "lesson"] | order(order asc) {
  _id,
  title,
  description,
  "slug": slug.current,
  "thumbnailUrl": thumbnail.asset->url,
  videoUrl,
  // dereference role to get role fields
  "role": role->{
    _id,
    title,
    "slug": slug.current
  },
  level,
  category,
  order
}`;

export const lessonsByRoleAndLevelQuery = groq`
*[
  _type == "lesson" &&
  role->slug.current == $roleSlug &&
  level->slug.current == $levelSlug
] | order(order asc) {
  _id,
  title,
  description,
  "slug": slug.current,
  "thumbnailUrl": thumbnail.asset->url,
  "videoUrl": video.asset->url,
  "roleSlug": role->slug.current,
  "levelSlug": level->slug.current,
  category,
  order
}
`;


export const quizQuery = `
*[_type == "quiz" && lesson->slug.current == $lessonSlug][0]{
  _id,
  title,
  lesson->{_id, title, slug},
  questions[]{
    question,
    options[]{
      text,
      isCorrect,
      explanation
    }
  }
}
`;
