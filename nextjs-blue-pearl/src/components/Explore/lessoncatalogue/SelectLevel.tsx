"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs"; // Clerk hook
import { useRouter } from "next/navigation";

type Props = {
  roleSlug: string;
  roleTitle: string;
  levels: { slug: string; title: string }[];
};

export default function SelectLevel({ roleSlug, roleTitle, levels }: Props) {
  const { user } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSelect(levelSlug: string) {
    if (!user) return alert("Please login first");
    setLoading(true);

    await fetch("/api/saveProgress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        roleSlug,
        roleTitle,
        levelSlug,
        progress: 0, // starting at 0%
      }),
    });

    setLoading(false);
    router.push(`/lessons/${roleSlug}/${levelSlug}`); // go to lesson catalogue
  }

  return (
    <div className="space-y-4">
      {levels.map((level) => (
        <button
          key={level.slug}
          onClick={() => handleSelect(level.slug)}
          className="w-full bg-blue-500 text-white rounded-lg px-4 py-3 hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? "Saving..." : `Start ${level.title}`}
        </button>
      ))}
    </div>
  );
}
