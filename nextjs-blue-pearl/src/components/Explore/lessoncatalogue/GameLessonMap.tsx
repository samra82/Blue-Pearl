"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import PathCurvy from "./path";
import Platform from "./platform";
import { useClickSound } from "@/lib/useClickSound"; 

interface Lesson {
  _id?: string;
  title?: string;
  slug?: string;
  imageUrl?: string;
}

export default function GameLessonMap({
  lessons,
  roleImageUrl,
  roleSlug,
  levelSlug,
  totalLessons = 10,
  currentLessonIndex = 0
}: {
  lessons: Lesson[];
  roleImageUrl: string;
  roleSlug: string;
  levelSlug: string;
  totalLessons?: number;
  currentLessonIndex?: number;
}) {
  const router = useRouter();

  // click sound hook
  const playClick = useClickSound("/sounds/click.mp3");
  const [viewportWidth, setViewportWidth] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(600);

  useEffect(() => {
    const updateSize = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(Math.max(480, window.innerHeight - 64));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const allLessons = useMemo(() => {
    return Array.from({ length: totalLessons }, (_, index) => lessons[index] ?? null);
  }, [lessons, totalLessons]);

  const width = Math.max(viewportWidth || 1200, totalLessons * 280);
  const mapWidth = width + 80;
  const height = viewportHeight;

  // path for roller coaster
  const lessonCount = allLessons.length + 1;
  const step = totalLessons > 0 ? width / totalLessons : width;
  const amplitude = 80;
  let d = `M 40 ${height / 2}`;
  for (let i = 1; i < lessonCount; i++) {
    const x = step * i + 40;
    const cp1x = x - step / 2;
    const cp1y = height / 2 + (i % 2 === 0 ? -amplitude : amplitude);
    const cp2x = x - step / 2;
    const cp2y = height / 2 + (i % 2 === 0 ? amplitude : -amplitude);
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${height / 2}`;
  }

  // positions for platforms
  const positions = Array.from({ length: lessonCount }, (_, i) => ({
    x: step * i + 40,
    y: height / 2 + (i % 2 === 0 ? -amplitude / 2 : amplitude / 2)
  }));

  return (
    <div
      className="relative w-full min-h-[480px] h-[calc(100dvh-64px)] overflow-x-auto overflow-y-hidden scrollbar-hide"
      style={{
        backgroundImage: "url('/explore/stone.jpg')", // your background image
        backgroundSize: "cover",
        
        backgroundRepeat: "repeat-x",
        backgroundPosition: "0% 0%",
        animation: "pan 60s linear infinite" // slow background movement
      }}
    >
      <div className="relative" style={{ width: mapWidth, height }}>
        <div className="absolute top-6 left-1/4 animate-float sm:top-10">
          <Image
            src="/explore/planet.png"
            alt="planet"
            width={160}
            height={160}
            className="h-28 w-28 sm:h-40 sm:w-40"
          />
        </div>

        <PathCurvy width={mapWidth} height={height} pathD={d} />

        {allLessons.map((lesson, i) => {
          const isCompleted = i < currentLessonIndex;
        return (
          <div
            key={i}
            className="absolute z-10 text-center cursor-pointer"
            style={{
              left: positions[i + 1].x,
              top: positions[i + 1].y,
              transform: "translate(-50%, -50%)"
            }}
            onClick={() => {
              playClick(); // 🔊 play sound
              if (lesson?.slug) {
                router.push(`/explore/${roleSlug}/${levelSlug}/${lesson.slug}`);
              } else {
                router.push(`/explore/${roleSlug}/${levelSlug}/lesson-${i + 1}`);
              }
            }}
          >
            <Platform index={i} completed={isCompleted} locked={!lesson} />
            {lesson?.title && (
              <p className="mt-2 max-w-28 text-[11px] font-semibold text-white drop-shadow-md sm:max-w-32 sm:text-xs">
                {lesson.title}
              </p>
            )}
          </div>
        );
      })}

        <Image
          src={roleImageUrl}
          alt="Role Character"
          width={100}
          height={100}
          className="absolute z-20 transition-all"
          style={{
            left: `${positions[currentLessonIndex].x - 50}px`,
            top: `${positions[currentLessonIndex].y - 150}px`
          }}
        />
      </div>
    </div>
  );
}
