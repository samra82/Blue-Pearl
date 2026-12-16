// src/app/explore/[roleSlug]/page.tsx
import { sanityClient } from "@/lib/sanity";
import { allLevelsQuery } from "@/lib/queries";
import LevelsList from "@/components/Explore/level/LevelsList";

const roleThemeCopy: Record<string, { heading: string; description: string }> = {
  "pollution-investigator": {
    heading: "Choose Your Investigation Level",
    description: "Follow the evidence and build your skills to investigate pollution on Earth.",
  },
  "climate-data-analyst": {
    heading: "Choose Your Climate Mission",
    description: "Explore climate data and sharpen your understanding of a changing planet.",
  },
  "marine-biologist": {
    heading: "Choose Your Ocean Expedition",
    description: "Dive into ocean science and discover how to protect marine life.",
  },
  "disaster-manager": {
    heading: "Choose Your Response Training",
    description: "Prepare for environmental hazards and learn how communities can respond.",
  },
};

export default async function RoleLevelPage(
  props: { params: Promise<{ roleSlug: string }> } 
) {

  const { roleSlug } = await props.params;

  // get role title (for header)
  const roleData = await sanityClient.fetch(
    `*[_type=="role" && slug.current==$slug][0]{_id,title}`,
    { slug: roleSlug }
  );

  // fetch ALL levels (not filtered by role)
  const levels = await sanityClient.fetch(allLevelsQuery);

  return (
     <LevelsList
            levels={levels}
            roleSlug={roleSlug}
            roleTitle={roleData?.title} // <--- Yahan Optional Chaining lagayein
            themeCopy={roleThemeCopy[roleSlug] ?? {
              heading: "Choose Your Learning Level",
              description: "Select a level and begin your learning journey.",
            }} // <--- Yahan Optional Chaining lagayein
        />
  );
}
