import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "qzjtd5z5",
  dataset: "bluepearl",
  apiVersion: "2024-01-01",
  useCdn: false,
});