import { NextRequest, NextResponse } from "next/server";
import { createClient } from "next-sanity";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 });
    }

    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
    const token = process.env.SANITY_API_TOKEN;

    if (!projectId || !dataset || !token) {
      throw new Error("Missing Sanity configuration for contact submissions");
    }

    const sanityServerClient = createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      token,
      useCdn: false,
    });

    await sanityServerClient.create({
      _type: 'contactMessage',
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } 
  catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, error: "Failed to save message" }, { status: 500 });
  }
}
