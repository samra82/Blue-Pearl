// app/explore/[roleSlug]/[levelSlug]/page.tsx
import GameLessonMap from "@/components/Explore/lessoncatalogue/GameLessonMap";
import { groq } from "next-sanity";
import { client } from "@/sanity/client";

const lessonsQuery = groq`
*[_type == "lesson" && role->slug.current == $roleSlug && level->slug.current == $levelSlug]{
  _id,
  title,
  "slug": slug.current
} | order(order asc)
`;

const roleQuery = groq`
*[_type == "role" && slug.current == $roleSlug][0]{
  "imageUrl": image.asset->url
}
`;
export default async function LevelPage({ params }: { params: Promise<{ roleSlug: string; levelSlug: string }> }) {
  const { roleSlug, levelSlug } = await params;


  const [lessons, role] = await Promise.all([
    client.fetch(lessonsQuery, { roleSlug, levelSlug }),
    client.fetch(roleQuery, { roleSlug }),
  ]);
  if (!role) {
    return <div className="p-6">Role not found</div>;
  }

  return (
    <GameLessonMap
      lessons={lessons}
      roleImageUrl={role.imageUrl || "/explore/planet.png"}
      roleSlug={roleSlug}
      levelSlug={levelSlug}
      totalLessons={10}
    />
  );
}
