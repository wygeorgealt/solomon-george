"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, User, Mail } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/work", label: "Work", icon: Briefcase },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function FloatingPillDock() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop vertical pill dock */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 rounded-full border-2 border-black bg-white p-2 retro-shadow-md"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform duration-150 ${
                active
                  ? "border-black bg-[#B6EA36] text-black retro-shadow-sm"
                  : "border-transparent text-black hover:border-black hover:bg-[#5FC935]/30"
              }`}
            >
              <Icon className="h-5 w-5 stroke-[2.2]" />
              <span className="pointer-events-none absolute left-14 whitespace-nowrap border-2 border-black bg-black px-2.5 py-1 font-mono text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile horizontal bottom pill dock */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-2.5 py-1.5 retro-shadow-md"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={`flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-3.5 py-2 text-xs font-bold transition-colors ${
                active
                  ? "border-black bg-[#B6EA36] text-black"
                  : "border-transparent text-black"
              }`}
            >
              <Icon className="h-4 w-4 stroke-[2.2]" />
              {active ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
