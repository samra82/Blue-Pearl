// app/explore/[roleSlug]/[levelSlug]/[lessonSlug]/page.tsx
import { client } from "@/sanity/client";
import { groq } from "next-sanity";
import LessonClient from "./LessonClient";
import Link from "next/link";

const lessonQuery = groq`
*[_type == "lesson" &&
  slug.current == $lessonSlug &&
  role->slug.current == $roleSlug &&
  level->slug.current == $levelSlug][0]{
  _id,
  title,
  description,
  "thumbnail": thumbnail.asset->url,
  "video": video.asset->url
}
`;

export default async function LessonPage({
  params,
}: {
  params:Promise<{ roleSlug: string; levelSlug: string; lessonSlug: string}> }
) {
  const { roleSlug, levelSlug, lessonSlug } = await params;

  let lesson = await client.fetch(lessonQuery, {
    roleSlug,
    levelSlug,
    lessonSlug,
  });

  if (!lesson) {
    lesson = await client.fetch(
      `*[_type == "lesson" && slug.current == $lessonSlug][0]{
        _id,
        title,
        description,
        "thumbnail": thumbnail.asset->url,
        "video": video.asset->url
      }`,
      { lessonSlug }
    );
  }

  if (!lesson) {
    return (
      <main className="min-h-[calc(100dvh-64px)] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 text-center text-gray-800 shadow-xl">
          <h1 className="text-xl sm:text-2xl font-bold">This lesson is not available right now</h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            It has not been published for this role and level yet. Please check another lesson.
          </p>
          <Link
            href={`/explore/${roleSlug}/${levelSlug}`}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-[#00E6E6] px-6 py-3 font-semibold text-black hover:bg-[#00FFFF]"
          >
            Back to lessons
          </Link>
        </div>
      </main>
    );
  }

  return (
    <LessonClient
      lesson={lesson}
      roleSlug={roleSlug}
      levelSlug={levelSlug}
      lessonSlug={lessonSlug}    />
  );
}
