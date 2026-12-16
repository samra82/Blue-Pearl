// app/api/leaderboard/route.ts
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  const db = await getDb();
  // aggregation: count completed lessons per user
  const top = await db
    .collection("progress")
    .aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: "$userId", completed: { $sum: 1 } } },
      { $sort: { completed: -1 } },
      { $limit: 20 },
    ])
    .toArray();

  return NextResponse.json({ top });
}
