"use client";
import React from "react";
import { Lock } from "lucide-react";

const Platform = ({
  index,
  completed = false,
  locked = false,
}: {
  index: number;
  completed?: boolean;
  locked?: boolean;
}) => {
  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 text-white text-sm sm:text-base font-bold shadow-lg ${
          locked
            ? "bg-slate-700 border-slate-500"
            : completed
              ? "bg-green-500 border-green-600"
              : "bg-purple-500 border-purple-600"
        }`}
      >
        {locked ? <Lock className="w-5 h-5" aria-label={`Lesson ${index + 1} unavailable`} /> : index + 1}
      </div>
    </div>
  );
};

export default Platform;
