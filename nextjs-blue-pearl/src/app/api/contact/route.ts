import { NextRequest, NextResponse } from "next/server";
import { sanityServerClient } from "@/lib/sanity";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 });
    }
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
