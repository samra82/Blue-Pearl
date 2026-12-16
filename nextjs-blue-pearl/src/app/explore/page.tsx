import { sanityClient } from "@/lib/sanity";
import { rolesQuery } from "@/lib/queries";
import { RoleSlider } from "@/components/Explore/role/RoleSlider";

export default async function ExplorePage() {
  const roles = await sanityClient.fetch(rolesQuery);

  return (
    <main className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Explore Roles</h1>
      <RoleSlider roles={roles} />
    </main>
  );
}
