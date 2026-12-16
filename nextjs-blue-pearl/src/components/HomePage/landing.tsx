"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../ui/button";
import Earth from "./Earth";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const [globeSize, setGlobeSize] = useState(3.8);
  const globeRef = useRef<HTMLDivElement | null>(null);
  const targetRingRef = useRef<HTMLDivElement | null>(null);
  const pointsRef = useRef<HTMLDivElement[]>([]);

  // ---------- Responsive Globe Size ----------
  useEffect(() => {
    const handleResize = (): void => {
      const width = window.innerWidth;
      if (width < 640) setGlobeSize(1.8);
      else if (width < 768) setGlobeSize(2.2);
      else if (width < 1024) setGlobeSize(3.0);
      else setGlobeSize(3.8);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ---------- Globe Transition + Lock ----------
  useEffect(() => {
    if (
      window.innerWidth < 768 ||
      !globeRef.current ||
      !targetRingRef.current
    ) {
      return;
    }

    const globe = globeRef.current;
    const ring = targetRingRef.current;

    const getOffsets = () => {
      const ringRect = ring.getBoundingClientRect();
      const globeRect = globe.getBoundingClientRect();

      const ringCenterX = ringRect.left + window.scrollX + ringRect.width / 2;
      const ringCenterY = ringRect.top + window.scrollY + ringRect.height / 2;

      const globeCenterX =
        globeRect.left + window.scrollX + globeRect.width / 2;
      const globeCenterY =
        globeRect.top + window.scrollY + globeRect.height / 2;

      const xTweak = 0;
      const yTweak = -200;

      return {
        x: ringCenterX - globeCenterX + xTweak,
        y: ringCenterY - globeCenterY + yTweak,
        scale: (ringRect.width * 0.5) / globeRect.width,
      };
    };

    const offsets = getOffsets();

    // Hero → Ring transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#globe-section",
        start: "top centre",
        endTrigger: "#how-it-works-wrapper",
        end: "top center",
        scrub: true,
        pin: globe,
        pinSpacing: false,
      },
    });

    tl.to(globe, {
      x: offsets.x,
      y: offsets.y - 80,
      scale: offsets.scale,
      ease: "power1.inOut",
    });

    // Pin globe while How It Works animates
    ScrollTrigger.create({
      trigger: "#how-it-works-wrapper",
      start: "top centre",
      end: "+=1500",
      pin: globe,
      onEnter: () => gsap.set(globe, { y: "-=30" }),
      onEnterBack: () => gsap.set(globe, { y: "-=30" }),
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // ---------- How It Works Text + Points ----------
  useEffect(() => {
    if (!pointsRef.current.length) return;

    const startBtn = document.getElementById("start-btn");

    const pointsTL = gsap.timeline({
      scrollTrigger: {
        trigger: "#how-it-works-wrapper",
        start: "top centre",
        end: "+=1500",
        scrub: true,
        pin: true,
      },
    });

    pointsRef.current.forEach((point, i) => {
      pointsTL.to(
        point,
        { autoAlpha: 1, y: 0, duration: 0.8 },
        `+=${i === 0 ? 0.5 : 0.5}`
      );
    });

    if (startBtn) {
      pointsTL.to(startBtn, { autoAlpha: 1, y: 0, duration: 1 }, "+=0.3");
    }

 return () => {
    pointsTL.kill();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
  }, []);

  const steps = [
    {
      title: "STEP 1: CHOOSE YOUR ROLE",
      text: "Where and how you want to explore",
    },
    {
      title: "STEP 2: SELECT YOUR LEVEL",
      text: "Personalize it for your needs",
    },
    { title: "STEP 3: START YOUR JOURNEY", text: "Enjoy the seamless process" },
  ];

  return (
    <main className="w-full text-white">
      {/* Hero Section */}
      <section
        id="globe-section"
        className="w-full min-h-screen flex flex-col items-center justify-between overflow-visible px-4 sm:px-6"
      >
        <div className="text-center pt-16 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg mb-6 sm:mb-8">
            Dive Into Earth’s Secrets
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8">
            Learn more about this fascinating miracle that we call our home,
            Planet Earth.
          </p>
          <Button asChild className="px-6 sm:px-10 py-3 sm:py-6 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF]">
            <Link href="/explore">Get Started</Link>
          </Button>
        </div>

        {/* Globe */}
        <div
          id="globe-wrapper"
          className="relative w-full flex justify-center items-center mt-8"
        >
          <div
            ref={globeRef}
            className="absolute aspect-square w-[80vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] flex justify-center items-center mt-8"
          >
            <Earth scale={globeSize} />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works-wrapper"
        className="flex flex-col md:flex-row items-center justify-center min-h-[90vh] relative px-4 sm:px-6"
      >
        {/* Left Text */}
        <div className="w-full md:w-1/2 space-y-8 mt-10 ml-8 text-center md:text-left">
          <h2 className="text-xl mt-4 mb-6 sm:text-2xl md:text-3xl font-bold">
            How It Works
          </h2>

          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el: HTMLDivElement | null) => {
                if (el) pointsRef.current[i] = el;
              }}
              className="opacity-0 translate-y-10 mb-5"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg">{step.text}</p>
            </div>
          ))}

          <Button
            asChild
            id="start-btn"
            className="opacity-0 translate-y-6 px-6 sm:px-10 py-3 sm:py-6 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF] mt-6 md:mt-0"
          >
            <Link href="/explore">Start Now</Link>
          </Button>
        </div>

        {/* Right Circle Target */}
        <div className="hidden md:flex md:w-1/2 justify-center items-center mt-8 md:mt-0 relative">
          <div
            ref={targetRingRef}
            className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 lg:w-72 lg:h-72 border-4 border-blue-500 rounded-full flex items-center justify-center"
          ></div>
        </div>
      </section>
    </main>
  );
}
