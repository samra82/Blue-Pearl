"use client";
import { FC, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import { RoleCard } from "./RoleCard";
import { Lock } from "lucide-react"; 
import "keen-slider/keen-slider.min.css";

type Role = {
  _id: string;
  title: string;
  description: string;
  slug: string;
  imageUrl: string;
};

type Props = {
  roles: Role[];
};

export const RoleSlider: FC<Props> = ({ roles }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 3, spacing: 16 },
    loop: false, // 👈 ab repeat nahi hoga
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    breakpoints: {
      "(max-width: 768px)": {
        slides: { perView: 1, spacing: 12 },
      },
      "(max-width: 1024px)": {
        slides: { perView: 2, spacing: 12 },
      },
    },
  });

  // Normal + Locked Roles
const allSlides = [
  ...roles,
  {
    _id: "locked-1",
    title: "Locked Role",
    description: "Unlock this role by progressing further.",
    slug: "#",
    imageUrl: "", // 👈 empty string de diya
  },
  {
    _id: "locked-2",
    title: "Locked Role",
    description: "Unlock this role by progressing further.",
    slug: "#",
    imageUrl: "",
  },
];


  return (
    <div className="relative">
      {/* Slider */}
      <div ref={sliderRef} className="keen-slider">
        {allSlides.map((role) => (
          <div key={role._id} className="keen-slider__slide flex relative">
            <RoleCard {...role} />

            {/* Agar locked role hai to overlay lagao */}
            {role._id.startsWith("locked") && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-2xl">
                <Lock className="w-12 h-12 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => instanceRef.current?.prev()}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#00E6E6] shadow p-2 rounded-full z-10 hover:bg-[#00FFFF] "
      >
        ◀
      </button>
      <button
        onClick={() => instanceRef.current?.next()}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#00E6E6] shadow p-2 rounded-full z-10 hover:bg-[#00FFFF]"
      >
        ▶
      </button>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-4 gap-2">
        {allSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => instanceRef.current?.moveToIdx(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === idx ? "bg-[#00E6E6] scale-110" : "bg-[#E0E0E0] "
            }`}
          />
        ))}
      </div>
    </div>
  );
};
