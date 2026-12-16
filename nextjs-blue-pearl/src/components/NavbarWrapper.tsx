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

  // Keep the public navigation available if Clerk is slow or unreachable.
  return isLoaded && isSignedIn ? <NavbarAfterAuth /> : <Navbar />;
}
