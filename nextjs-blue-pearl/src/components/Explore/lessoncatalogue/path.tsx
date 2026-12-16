"use client";
import React from "react";

export default function PathCurvy({
  width,
  height,
  pathD
}: {
  width: number;
  height: number;
  pathD: string;
}) {
  return (
    <svg
      className="absolute top-0 left-0"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      {/* Glow gradient path */}
      <path
        d={pathD}
        stroke="url(#gradient)"
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      {/* Dotted line */}
      <path
        d={pathD}
        stroke="white"
        strokeWidth="2"
        fill="none"
        strokeDasharray="2 18"
        filter="url(#dotGlow)"
      />

      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff7ce5" />
          <stop offset="100%" stopColor="#7dfdff" />
        </linearGradient>

        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
