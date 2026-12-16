import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { connectToDb } from "@/lib/mongodb";
import Progress from "@/models/Progress";
import BadgeEarned from "@/models/BadgeEarned";
import { client } from "@/sanity/client";

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  await connectToDb();

  const url = new URL(request.url);
  const roleSlug = url.searchParams.get("roleSlug") ?? undefined;
  const levelSlug = url.searchParams.get("levelSlug") ?? undefined;

  const filter: Record<string, string> = { userId: user.id };
  if (roleSlug) filter.roleSlug = roleSlug;
  if (levelSlug) filter.levelSlug = levelSlug;

  const rows = await Progress.find(filter).lean();
  const completed = rows.filter((r) => r.status === "completed").map((r) => r.lessonId);
  const completedCount = completed.length;

  const earnedBadges = await BadgeEarned.find({ userId: user.id })
    .sort({ awardedAt: -1 })
    .lean();
  const customBadgeSlugs = earnedBadges
    .map((badge) => badge.badgeKey)
    .filter((badgeKey) => !/^(first-complete|bronze|silver|gold)-/.test(badgeKey));
  const sanityBadges: {
    _id: string;
    title: string;
    slug: string;
    iconUrl?: string;
  }[] = customBadgeSlugs.length
    ? await client.fetch(
        `*[_type == "badge" && slug.current in $slugs]{
          _id,
          title,
          "slug": slug.current,
          "iconUrl": icon.asset->url
        }`,
        { slugs: customBadgeSlugs }
      )
    : [];
  const badgeTiers: Record<
    string,
    { title: string; icon: string; threshold: number }
  > = {
    "first-complete": { title: "First Mission Complete", icon: "🧭", threshold: 1 },
    bronze: { title: "Bronze Explorer", icon: "🥉", threshold: 3 },
    silver: { title: "Silver Explorer", icon: "🥈", threshold: 6 },
    gold: { title: "Gold Explorer", icon: "🥇", threshold: 10 },
  };
  const badges = earnedBadges.map((earnedBadge) => {
    const sanityBadge = sanityBadges.find(
      (badge) => badge.slug === earnedBadge.badgeKey
    );
    const [, tierKey, levelSlug] =
      /^(first-complete|bronze|silver|gold)-(.+)$/.exec(earnedBadge.badgeKey) ?? [];
    const tier = tierKey ? badgeTiers[tierKey] : undefined;
    const levelLabel =
      levelSlug && levelSlug !== "global"
        ? ` · ${levelSlug.replace(/^level-/, "Level ").toUpperCase()}`
        : "";
    const title =
      sanityBadge?.title ??
      (tier
        ? `${tier.title}${levelLabel}`
        : earnedBadge.badgeKey
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "));

    return {
      _id: String(earnedBadge._id),
      badgeKey: earnedBadge.badgeKey,
      title,
      description: tier
        ? `Awarded for completing ${tier.threshold} lesson${tier.threshold === 1 ? "" : "s"}.`
        : "Earned by completing a lesson challenge.",
      icon: tier?.icon,
      iconUrl: sanityBadge?.iconUrl,
      awardedAt: earnedBadge.awardedAt,
    };
  });

  return NextResponse.json({
    data: {
      rows,
      completed,
      completedCount,
      badges,
    },
  });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    lessonId?: string;
    lessonSlug?: string;
    roleSlug?: string;
    levelSlug?: string;
    status?: "not_started" | "in_progress" | "completed";
    score?: number | null;
  } | null;
  if (!body) {
    return NextResponse.json({ error: "Missing request body" }, { status: 400 });
  }

  let lessonId = body.lessonId;
  const lessonSlug = body.lessonSlug;
  const { roleSlug, levelSlug, status = "completed", score = null } = body;

  if (!lessonId && lessonSlug) {
    const lesson = await client.fetch(
      `*[_type == "lesson" && slug.current == $lessonSlug][0]{ _id }`,
      { lessonSlug }
    );
    lessonId = lesson?._id;
  }

  if (!lessonId) {
    return NextResponse.json({ error: "Missing lessonId or lessonSlug" }, { status: 400 });
  }

  await connectToDb();

  // upsert progress
  const now = new Date();
  const update: Record<string, string | number | Date | undefined> = {
    userId: user.id,
    lessonId,
    roleSlug,
    levelSlug,
    status,
  };
  if (status === "completed") {
    update.completedAt = now;
  }
  if (score !== null) update.score = score;

  await Progress.updateOne({ userId: user.id, lessonId }, { $set: update }, { upsert: true });

  // Count completed lessons for thresholds
  const countFilter: Record<string, string> = { userId: user.id, status: "completed" };
  if (roleSlug) countFilter.roleSlug = roleSlug;
  if (levelSlug) countFilter.levelSlug = levelSlug;
  const completedCount = await Progress.countDocuments(countFilter);

  const newlyAwarded: string[] = [];

  // Generic thresholds badges
  const thresholds = [
    { n: 1, key: `first-complete-${levelSlug ?? "global"}` },
    { n: 3, key: `bronze-${levelSlug ?? "global"}` },
    { n: 6, key: `silver-${levelSlug ?? "global"}` },
    { n: 10, key: `gold-${levelSlug ?? "global"}` },
  ];

  for (const t of thresholds) {
    if (completedCount >= t.n) {
      const exists = await BadgeEarned.findOne({ userId: user.id, badgeKey: t.key });
      if (!exists) {
        await BadgeEarned.create({ userId: user.id, badgeKey: t.key, meta: { levelSlug, roleSlug } });
        newlyAwarded.push(t.key);
      }
    }
  }

  // 🟩 Award badge attached to this lesson in Sanity if score is good
  if (status === "completed" && score !== null) {
    const lessonQuery = `*[_type=="lesson" && _id==$id][0]{badge->{slug{current}}}`;
    const lesson = await client.fetch(lessonQuery, { id: lessonId });

    const badgeSlug = lesson?.badge?.slug?.current;
    if (badgeSlug && score >= 80) {
      const exists = await BadgeEarned.findOne({ userId: user.id, badgeKey: badgeSlug });
      if (!exists) {
        await BadgeEarned.create({ userId: user.id, badgeKey: badgeSlug, meta: { lessonId } });
        newlyAwarded.push(badgeSlug);
      }
    }
  }

  // Return updated summary
  const userRows = await Progress.find({ userId: user.id }).lean();
  const userCompleted = userRows.filter((r) => r.status === "completed").map((r) => r.lessonId);
  const userBadges = await BadgeEarned.find({ userId: user.id }).lean();

  return NextResponse.json({
    ok: true,
    newlyAwarded,
    data: {
      completed: userCompleted,
      completedCount: userCompleted.length,
      badges: userBadges,
    },
  });
}
