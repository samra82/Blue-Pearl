"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { JSX } from "react/jsx-runtime";

const links = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar(): JSX.Element {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav
      className="w-full bg-[#FFFFFF] text-[#1F2937] shadow-md sticky top-0 z-50"
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/nav-icon.svg"
            alt="Blue Pearl Logo"
            width={800}
            height={500}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-8 w-8"
          />
          <span className="text-xl font-bold text-[#2563EB]">Blue Pearl</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 relative">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium hover:text-[#2563EB] transition-colors"
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#2563EB]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button className="bg-[#FF6F61] text-white transform transition-all duration-200 hover:scale-105 hover:bg-[#E85B50]">
            <Link href={"/sign-in"}>
            Log in
            </Link>
          </Button>
          <Button className="bg-[#00E6E6] text-black transform transition-all duration-200 hover:scale-105 hover:bg-[#00FFFF]">
             <Link href={"/sign-up"}>
             Start For Free
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#1F2937]"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden flex flex-col items-center bg-[#FFFFFF] shadow-lg overflow-hidden"
        >
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 text-sm font-medium hover:bg-[#F3F4F6] hover:text-[#2563EB] transition-colors relative"
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline-mobile"
                    className="absolute left-1/4 right-1/4 bottom-1 h-[2px] bg-[#2563EB]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <div className="flex flex-col gap-2 py-4 w-full px-6">
            <Button className="bg-[#EF4444] text-white w-full transform transition-all duration-200 hover:scale-105 hover:bg-[#DC2626]">
              Log in
            </Button>
            <Button className="bg-[#06B6D4] text-black w-full transform transition-all duration-200 hover:scale-105 hover:bg-[#0891B2]">
              Start For Free
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
