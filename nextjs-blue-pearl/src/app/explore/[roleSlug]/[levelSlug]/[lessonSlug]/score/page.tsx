// src/app/explore/[roleSlug]/[levelSlug]/[lessonSlug]/score/page.tsx
import Link from "next/link";
import ScoreBadges from "./ScoreBadges";
import { client } from "@/sanity/client";

interface Badge {
  _id: string;
  title: string;
  iconUrl?: string;
}

export default async function ScorePage({
  params,
  searchParams,
}: {
  params: Promise<{ roleSlug: string; levelSlug: string; lessonSlug: string }>;
  searchParams: Promise<{ score?: string | string[] }>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const { roleSlug, levelSlug, lessonSlug } = resolvedParams;

  const scoreParam = resolvedSearchParams.score;
  const score = scoreParam ? Number(scoreParam) : 0;

  const badge = await client.fetch(
    `*[_type == "lesson" && slug.current == $lessonSlug][0]{
      badge->{ _id, title, "iconUrl": icon.asset->url }
    }`,
    { lessonSlug }
  );
  const badges: Badge[] = badge?.badge ? [badge.badge] : [];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-10 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed 🎉</h1>

        <p className="text-xl text-gray-700 mb-4">
          Your Score: <span className="font-bold">{score}</span>
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your Badge</h2>

        <ScoreBadges badges={badges} />

        <div className="mt-3 flex justify-between">
          <Link
            href={`/explore/${roleSlug}/${levelSlug}`}
            className="inline-block px-8 py-3 bg-[#FF6F61] text-[#FAFAFA] rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#E85B50]">
            Back to Map
          </Link>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-3 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF]">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
