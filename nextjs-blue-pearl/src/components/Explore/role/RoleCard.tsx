"use client";
import { FC } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useClickSound } from "@/lib/useClickSound";
import { Lock } from "lucide-react";

type RoleCardProps = {
  title: string;
  description: string;
  slug: string;
  imageUrl?: string; // optional
  imageOffsetTop?: number;
  locked?: boolean;
};

export const RoleCard: FC<RoleCardProps> = ({
  title,
  description,
  slug,
  imageUrl,
  imageOffsetTop = 0,
  locked = false,
}) => {
  const playClick = useClickSound();

  return (
    <Link href={slug === "#" ? "#" : `/explore/${slug}`} onClick={playClick}>
      <motion.div
        whileHover={!locked ? { scale: 1.03, y: -4 } : {}}
        className={`relative flex rounded-2xl shadow-md border h-[220px] md:h-[240px] overflow-hidden transition-all
          ${locked 
            ? "bg-gray-900 border-gray-700 text-white" 
            : "bg-gradient-to-r from-blue-50 to-cyan-100 border-gray-200 text-[#333333]"
          }`}
      >
        {/* ✅ Normal Role → show image */}
        {!locked && imageUrl && (
          <div className="relative w-1/3 flex items-end justify-center">
            <div
              className="relative w-[160px] md:w-[200px] h-[220px] md:h-[240px]"
              style={{ top: imageOffsetTop }}
            >
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-contain pointer-events-none select-none"
                sizes="(max-width:768px) 40vw, 200px"
              />
            </div>
          </div>
        )}

        {/* ✅ Text Section */}
        <div className="flex-1 p-6 flex flex-col justify-center text-center">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-sm md:text-base">{description}</p>
        </div>

        {/* ✅ Locked Overlay */}
        {locked && (
          <div className="absolute  inset-0 flex items-center justify-center bg-black/60">
            <Lock className="w-10 h-10 text-white" />
          </div>
        )}
      </motion.div>
    </Link>
  );
};
