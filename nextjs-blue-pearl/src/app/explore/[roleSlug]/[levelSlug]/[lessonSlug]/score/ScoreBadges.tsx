// ScoreBadges.tsx  (client)
"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface Badge {
  _id: string;
  title: string;
  iconUrl?: string;
}

export default function ScoreBadges({ badges }: { badges: Badge[] }) {
  if (badges.length === 0) return <p className="text-gray-600">No badges yet — keep learning!</p>;
  return (
    <div className="flex justify-center">
      {badges.map((b) => (
        <motion.div
          key={b._id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 150 }}
          className="flex flex-col items-center justify-center"
        >
          {b.iconUrl && (
            <Image
              src={b.iconUrl}
              alt={b.title}
              width={180}
              height={180}
              className="mb-2 drop-shadow-lg"
            />
          )}
          <span className="text-lg font-semibold text-gray-800">{b.title}</span>
        </motion.div>
      ))}
    </div>
  );
}
