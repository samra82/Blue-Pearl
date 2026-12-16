import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

type Achievement = {
  _id: string;
  badgeKey: string;
  title: string;
  description: string;
  icon?: string;
  iconUrl?: string;
  awardedAt: string;
};

type AchievementsProps = {
  achievements: Achievement[];
  isLoading: boolean;
  error: string | null;
};

export default function Achievements({
  achievements,
  isLoading,
  error,
}: AchievementsProps) {
  return (
    <section className="py-10 text-center">
      <h2 className="text-2xl font-bold">Achievements / Badges</h2>
      <p className="text-gray-300">Your earned badges</p>
      {isLoading ? (
        <p className="mt-6 text-sm text-gray-300" role="status">
          Loading your earned badges...
        </p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-300" role="alert">{error}</p>
      ) : achievements.length === 0 ? (
        <p className="mt-6 text-sm text-gray-300">
          No badges earned yet. Complete lessons to earn your first badge.
        </p>
      ) : (
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {achievements.map((badge) => (
            <Card key={badge._id}>
              <CardContent className="flex h-full flex-col items-center p-5 text-center sm:p-6">
                {badge.iconUrl ? (
                  <Image
                    src={badge.iconUrl}
                    alt=""
                    width={96}
                    height={96}
                    className="mb-3 h-20 w-20 object-contain sm:h-24 sm:w-24"
                  />
                ) : (
                  <span className="mb-3 text-5xl" aria-hidden="true">
                    {badge.icon ?? "🏅"}
                  </span>
                )}
                <h3 className="font-bold text-gray-900">{badge.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{badge.description}</p>
                <p className="mt-3 text-xs text-gray-500">
                  Earned {new Date(badge.awardedAt).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
