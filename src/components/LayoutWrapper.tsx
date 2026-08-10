"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";


export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isHomepage = pathname === "/";

  return (
    <>
      {!isAdmin && <Navbar />}
      {/* Navbar is now `fixed` so it no longer pushes content down via normal
          flow. The homepage wants that (the hero is meant to sit behind the
          nav at y=0), but every other page needs the nav's height restored
          as top padding so its content isn't hidden underneath the bar. */}
      {!isAdmin && !isHomepage ? <div className="pt-20">{children}</div> : children}
    </>
  );
}
