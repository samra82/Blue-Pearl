"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function LessonClient({
  lesson,
  roleSlug,
  levelSlug,
  lessonSlug, // 👈 add lessonSlug prop
}: {
  lesson: {
    _id: string;
    title: string;
    description: string;
    thumbnail?: string;
    video?: string;
    quizSlug?: string; // optional quiz slug
  };
  roleSlug: string;
  levelSlug: string;
  lessonSlug: string; // 👈 add to props
}) {
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">{lesson.title}</h1>
      <p className="text-[#FAFAFA] mt-2">{lesson.description}</p>

      {lesson.video && lesson.thumbnail ? (
        <div className="relative w-full my-4">
          {!showVideo ? (
            <div
              className="relative cursor-pointer"
              onClick={() => setShowVideo(true)}
            >
              <Image
                src={lesson.thumbnail}
                alt={lesson.title}
                width={800}
                height={400}
                className="rounded-lg"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-black bg-opacity-60 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <video
              controls
              autoPlay
              src={lesson.video}
              className="w-full rounded-lg"
            />
          )}
        </div>
      ) : lesson.video ? (
        <video
          controls
          src={lesson.video}
          className="w-full rounded-lg my-4"
        />
      ) : lesson.thumbnail ? (
        <Image
          src={lesson.thumbnail}
          alt={lesson.title}
          width={800}
          height={400}
          className="rounded-lg my-4"
        />
      ) : null}

      <div className="flex justify-between mt-4">
        <Button
          onClick={() => router.push(`/explore/${roleSlug}/${levelSlug}`)}
          className="px-6 sm:px-10 py-3 sm:py-6 bg-[#FF6F61] text-[#FAFAFA] rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#E85B50]"
        >
          Back to Map
        </Button>

        <Button
          onClick={() =>
            router.push(`/explore/${roleSlug}/${levelSlug}/${lessonSlug}/quiz`)
          }
          className="px-6 sm:px-10 py-3 sm:py-6 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF]">
          Get Quiz
        </Button>
      </div>
    </div>
  );
}
