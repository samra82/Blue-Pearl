"use client";

import { Button } from "@/components/ui/button";
import { SignUpButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="h-screen w-full flex flex-col md:flex-row">
      {/* Left Side - Background Image */}
      <div className="relative md:w-1/2 w-full h-screen md:h-auto">
        <Image
          src="/space-bg.png" // replace with your amazing background
          alt="Background"
          width={1600}
          height={1200}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70"></div>
        <div className="relative z-10 flex flex-col h-full justify-between p-6 text-white">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold">
            <Image
              src="/nav-icon.svg"
              alt="Blue Pearl Logo"
              width={800}
              height={500}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-8 w-8"
            />
            Blue Pearl
          </div>

          {/* Hero Text */}
          <h1 className="text-3xl md:text-4xl font-extrabold leading-snug mt-auto mb-8">
            START YOUR <br />
            <span className="text-cyan-400">JOURNEY TODAY!</span>
          </h1>
        </div>
      </div>

      {/* Right Side - Sign Up Card */}
      <div className="flex flex-col items-center justify-center w-full md:w-1/2 p-8">
        <div className=" flex flex-col items-start justify-center bg-white shadow-2xl rounded-xl w-full max-w-sm py-16 pl-12  ">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Create Your Account
          </h2>

          {/* Google Sign Up Button */}
          <SignUpButton mode="redirect" forceRedirectUrl="/">
            <Button
              className=" flex items-center justify-center py-5 bg-[#00E6E6] 
               text-black rounded-md shadow-md font-semibold 
               hover:scale-105 transition duration-300 hover:bg-[#00FFFF]"
            >
              <Image
                src="/google.png"
                alt="Google"
                width={20}
                height={20}
                className="h-5 w-5 mr-2"
              />
              Sign up with Google
            </Button>
          </SignUpButton>

          <p className="text-sm text-gray-600 text-center mt-6">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-[#00E6E6] underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Terms */}
        <p className="text-xs text-gray-500 mt-6 text-center">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="text-[#00E6E6] underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[#00E6E6] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
