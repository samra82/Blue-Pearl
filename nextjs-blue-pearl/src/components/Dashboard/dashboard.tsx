"use client";

import { useEffect, useState } from "react";
import UserInfo from "./user-info";
import QuickStats from "./QuickStats";
import ProgressOverview from "./ProgressOverview";
import Achievements from "./Achievements";
import MessageCard from "./MessageCard";

type EarnedBadge = {
  _id: string;
  badgeKey: string;
  title: string;
  description: string;
  icon?: string;
  iconUrl?: string;
  awardedAt: string;
};

export default function Dashboard() {
  const [badges, setBadges] = useState<EarnedBadge[]>([]);
  const [isLoadingBadges, setIsLoadingBadges] = useState(true);
  const [badgeError, setBadgeError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadBadges() {
      try {
        const response = await fetch("/api/progress", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Could not load your earned badges.");
        }

        const result: { data?: { badges?: EarnedBadge[] } } =
          await response.json();
        if (isMounted) {
          setBadges(result.data?.badges ?? []);
        }
      } catch {
        if (isMounted) {
          setBadgeError("Your earned badges could not be loaded. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setIsLoadingBadges(false);
        }
      }
    }

    loadBadges();
    return () => {
      isMounted = false;
    };
  }, []);

  const progressData = [
    { level: "1", progress: 80 },
    { level: "2", progress: 60 },
    { level: "3", progress: 40 },
    { level: "4", progress: 70 },
    { level: "5", progress: 50 },
    { level: "6", progress: 90 },
    { level: "7", progress: 60 },
  ];

  return (
    <div className="min-h-screen text-white">
      <UserInfo 
        role="Ocean Explorer"
        bio="Make waves with your learning journey!"
      />
      <QuickStats xp={1200} badges={badges.length} levels={2} />
      <ProgressOverview data={progressData} />
      <Achievements
        achievements={badges}
        isLoading={isLoadingBadges}
        error={badgeError}
      />
      <MessageCard message="Keep exploring, Samra! The sky is waiting for you." />
    </div>
  );
}
