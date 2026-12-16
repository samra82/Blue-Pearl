// lib/sanity.ts
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "qzjtd5z5";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "bluepearl";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01", // koi recent date (future proofing)
   token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// 🔒 write client (server side only)
export const sanityServerClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  token: process.env.SANITY_API_TOKEN, // sirf server-side
  useCdn: false,
});
