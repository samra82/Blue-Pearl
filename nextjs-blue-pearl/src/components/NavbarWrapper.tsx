"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./navbar/navbar";
import { useUser } from "@clerk/nextjs";
import { NavbarAfterAuth } from "./navbar/NavbarAfterAuth";

export default function NavbarWrapper() {
  const pathname = usePathname();
  const { isSignedIn, isLoaded } = useUser();

  // auth pages me navbar na dikhana
  const isAuthPage =
    pathname?.startsWith("/sign-in") || pathname?.startsWith("/sign-up");

  if (isAuthPage) return null;

  // Jab tak user load ho raha ho tab kuch bhi na dikhaye (flash avoid)
  if (!isLoaded) return null;

  // Agar user signed in hai to NavbarAfterAuth dikhaye warna normal Navbar
  return isSignedIn ? <NavbarAfterAuth /> : <Navbar />;
}
