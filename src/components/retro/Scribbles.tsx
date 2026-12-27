import type { ReactNode } from "react";

export function ScribbleUnderline({
  color = "#FF5537",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      aria-hidden="true"
      className={`scribble-underline w-full h-3 ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M3 12C45 4 95 14 140 7C175 2 198 11 217 6"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LightningDoodle({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M23 3L7 26H19L16 45L34 20H22L23 3Z"
        fill="#2347F5"
        stroke="#000000"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarSticker({
  color = "#F49BC1",
  className = "h-8 w-8",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 3L24.5 14.5L36 16L27.5 24L29.5 36L20 30L10.5 36L12.5 24L4 16L15.5 14.5L20 3Z"
        fill={color}
        stroke="#000000"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ZigZagDoodle({
  color = "#00BFAE",
  className = "h-5 w-14",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 15L14 4L25 15L36 4L47 15L61 4"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface StackedCardProps {
  backColor?: "sand" | "pink" | "green" | "blue" | "orange" | "teal";
  tilt?: "left" | "right" | "none";
  children: ReactNode;
  className?: string;
}

const backColorMap = {
  sand: "bg-[#FFC400]",
  pink: "bg-[#F49BC1]",
  green: "bg-[#00BFAE]",
  blue: "bg-[#2347F5]",
  orange: "bg-[#FF8A24]",
  teal: "bg-[#00BFAE]",
};

const tiltMap = {
  left: "-rotate-1 translate-x-2 translate-y-2",
  right: "rotate-1 translate-x-2 translate-y-2",
  none: "translate-x-2 translate-y-2",
};

export function StackedCard({
  backColor = "pink",
  tilt = "right",
  children,
  className = "",
}: StackedCardProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Back stacked card layer */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl border-2 border-black ${backColorMap[backColor]} ${tiltMap[tilt]}`}
      />
      {/* Front reading card */}
      <div className="relative h-full rounded-2xl border-2 border-black bg-white">
        {children}
      </div>
    </div>
  );
}
