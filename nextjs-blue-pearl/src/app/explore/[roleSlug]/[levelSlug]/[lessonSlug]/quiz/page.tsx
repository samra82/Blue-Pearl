// src/app/explore/[roleSlug]/[levelSlug]/[lessonSlug]/quiz/page.tsx
import { client } from "@/sanity/client";
import Quiz from "@/components/Explore/Quiz";

export default async function QuizPage({
  params,
}: {
  params: Promise<{ roleSlug: string; levelSlug: string; lessonSlug: string }>;
}) {
  // ✅ await the params
  const { roleSlug, levelSlug, lessonSlug } = await params;

  const quizQuery = `*[_type == "quiz" && lesson->slug.current == $lessonSlug][0]{
    _id,
    title,
    questions[] {
      question,
      correctOption,
      wrongOption,
      explanationCorrect,
      explanationWrong
    }
  }`;

  const quiz = await client.fetch(quizQuery, { lessonSlug });

  if (!quiz) {
    return <div className="p-6">No quiz found.</div>;
  }

  return (
    <Quiz
      quiz={quiz}
      lessonSlug={lessonSlug}
      roleSlug={roleSlug}
      levelSlug={levelSlug}
    />
  );
}
