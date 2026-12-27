import { MotionReveal } from "./MotionReveal";
import Link from "next/link";
import { profile } from "@/data/portfolio";

const socialLinks = [
  { label: "GitHub", href: profile.githubUrl, icon: "github" },
  { label: "Instagram", href: profile.instagramUrl, icon: "instagram" },
  { label: "X", href: profile.xUrl, icon: "x" },
] as const;

export function RetroFooter() {
  return (
    <footer className="w-full border-t-2 border-black bg-[#2347F5] text-white">
      <MotionReveal className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8 md:py-8">
        <div className="space-y-1">
          <Link href="/" className="font-display text-lg font-bold tracking-tight hover:text-[#FFC400]">
            {profile.name}.
          </Link>
          <p className="font-mono text-xs text-white/75">{profile.role} · Go backend development</p>
          <p className="pt-1 text-xs text-white/60">© 2026 {profile.name}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
          <nav aria-label="Footer navigation" className="flex items-center gap-4 font-semibold sm:gap-5">
            <Link href="/work" className="text-sm text-white/85 transition-colors hover:text-[#FFC400]">Work</Link>
            <Link href="/about" className="text-sm text-white/85 transition-colors hover:text-[#FFC400]">About</Link>
            <Link href="/contact" className="text-sm text-white/85 transition-colors hover:text-[#FFC400]">Contact</Link>
          </nav>

          <div className="flex items-center gap-2 border-l border-white/25 pl-4 sm:pl-5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Solomon George on ${social.label}`}
                title={social.label}
                className="retro-press inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white text-black"
              >
                {social.icon === "github" && <GitHubMark />}
                {social.icon === "instagram" && <InstagramMark />}
                {social.icon === "x" && <XMark />}
              </a>
            ))}
          </div>
        </div>
      </MotionReveal>
    </footer>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-none stroke-current stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-none stroke-current stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" className="fill-current stroke-none" />
    </svg>
  );
}

function XMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current">
      <path d="M18.9 2h3.1l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.5l7.3-8.4L1.8 2h6.4l4.4 6.7L18.9 2Zm-1.1 17.8h1.7L7.3 4.1H5.5l12.3 15.7Z" />
    </svg>
  );
}
