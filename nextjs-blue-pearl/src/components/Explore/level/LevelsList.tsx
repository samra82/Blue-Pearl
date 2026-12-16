"use client";

import Image from "next/image";
import Link from "next/link";
import { useClickSound } from "@/lib/useClickSound";

export default function LevelsList({
  levels,
  roleSlug,
  roleTitle,
  themeCopy,
}: {
  levels: {
    _id: string;
    title: string;
    description?: string;
    slug: string;
    imageUrl?: string;
    ageRange?: string;
  }[];
  roleSlug: string;
  roleTitle: string;
  themeCopy: { heading: string; description: string };
}) {
  const playClick = useClickSound();
  return (
    <main className="container mx-auto px-4 py-8 sm:py-12">
      <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          {roleTitle}
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          {themeCopy.heading}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          {themeCopy.description}
        </p>
      </header>

      <div className="flex flex-col items-center gap-5 sm:gap-8">
        {levels.map((level) => (
          <Link
            key={level._id}
            href={`/explore/${roleSlug}/${level.slug}`}
            onClick={playClick}
            className="block w-full max-w-4xl rounded-2xl bg-white shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl hover:bg-gray-50 sm:rounded-full"
          >
            <div
              className="flex flex-col items-center gap-4 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6"
            >
              {/* Circle image */}
              {level.imageUrl && (
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow">
                    <Image
                      src={level.imageUrl}
                      alt={level.title}
                      width={112}
                      height={112}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
              )}

              {/* Text + Age range */}
              <div className="flex-1 flex flex-col sm:flex-row sm:items-start w-full text-[#333333]">
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-semibold mb-2">{level.title}</h3>
                  {level.description && (
                    <p className="text-sm leading-relaxed">
                      {level.description}
                    </p>
                  )}

                  {/* Age range under text on mobile */}
                  {level.ageRange && (
                    <p className="mt-2 text-xs text-gray-800 font-medium sm:hidden">
                      *FOR AGES {level.ageRange}
                    </p>
                  )}
                </div>

                {/* Age range on same baseline as title on larger screens */}
                {level.ageRange && (
                  <div className=" sm:block mr-6 text-xs text-gray-500 font-medium whitespace-nowrap mt-1">
                    *FOR AGES {level.ageRange}
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
