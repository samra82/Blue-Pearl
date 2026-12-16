"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useUser, useClerk } from "@clerk/nextjs";

type UserInfoProps = {
  role: string;
  bio: string;
};

export default function UserInfo({ role, bio }: UserInfoProps) {
  const { user } = useUser();
  const { openUserProfile } = useClerk();

  if (!user) return null; // agar user login nahi hai to kuch na dikhao

  return (
    <div className="flex justify-between items-center p-6 bg-white text-gray-800 shadow rounded-lg">
      {/* Left Side: Profile Pic + Info */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 relative">
          <Image
            src={user.imageUrl || "/default-avatar.png"}
            alt={user.fullName || "User"}
            fill
            className="rounded-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-bold">{user.fullName}</h2>
          <span className="text-sm bg-gray-200 px-2 py-1 rounded">
            {role}
          </span>
          <p className="text-gray-600 mt-1">{bio}</p>
        </div>
      </div>

      {/* Right Side: Custom Edit Profile Button */}
      <Button
        className="px-6 sm:px-10 py-3 sm:py-6 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF] cursor-pointer"
        onClick={() => openUserProfile()}
      >
        Edit Profile
      </Button>
    </div>
  );
}
