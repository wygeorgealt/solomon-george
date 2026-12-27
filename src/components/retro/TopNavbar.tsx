"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { VisitorName } from "@/components/retro/VisitorExperience";

const navItems = [
  { href: "/about", label: "About Me" },
  { href: "/work", label: "Work" },
  { href: "/#hire-me", label: "Services" },
  { href: "/#build-log", label: "Build log" },
  { href: "/contact", label: "Contact" },
];

export function TopNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="reading-progress sticky top-0 z-40 w-full border-b-2 border-black bg-[#2347F5] text-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center text-lg font-black tracking-tight shrink-0"
        >
          <span>{profile.name.toLowerCase().replace(/\s+/g, "")}.</span>
        </Link>
        <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/60 px-3 py-1 font-mono text-[11px] font-bold sm:inline-flex">
          Player <VisitorName />
        </span>
        {/* Right: Clean editorial nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "font-bold text-[#FFC400] underline decoration-2 underline-offset-8"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-black bg-white text-black retro-shadow-sm"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 stroke-[2.2]" />
          ) : (
            <Menu className="h-5 w-5 stroke-[2.2]" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-black bg-[#2347F5] px-5 py-5 space-y-2"
        >
          <p className="px-2 pb-2 font-mono text-xs font-bold text-white">
            Playing as <VisitorName />
          </p>
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-full border-[1.5px] px-4 py-2.5 text-sm font-bold ${
                  active
                    ? "border-black bg-[#FFC400] text-black"
                    : "border-black bg-white text-black"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
