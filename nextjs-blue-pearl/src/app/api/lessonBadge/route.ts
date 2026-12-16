// app/api/lessonBadge/route.ts
import { client } from "@/sanity/client";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lessonSlug = searchParams.get("lessonSlug");

  if (!lessonSlug) {
    return new Response(
      JSON.stringify({ error: "lessonSlug is required" }),
      { status: 400 }
    );
  }

  try {
    const lesson = await client.fetch(
      `*[_type == "lesson" && slug.current == $lessonSlug][0]{
        badge->{
          _id,
          title,
          "iconUrl": icon.asset->url,
          slug
        }
      }`,
      { lessonSlug }
    );

    return new Response(
      JSON.stringify({ badge: lesson?.badge || null }),
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ error: "Failed to fetch badge" }),
      { status: 500 }
    );
  }
}
