"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer/footer";

export default function FooterWrapper() {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/sign-in") || pathname?.startsWith("/sign-up");

  if (isAuthPage) return null;
  return <Footer />;
}
