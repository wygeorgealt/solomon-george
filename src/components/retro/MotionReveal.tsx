"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useVisitorName } from "./VisitorExperience";

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "rise" | "card" | "photo";
}

export function MotionReveal({
  children,
  delay = 0,
  className = "",
  variant = "rise",
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const started = Boolean(useVisitorName());
  const visible = useInView(ref, { once: true, margin: "0px 0px -24px 0px" });

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${className}`}
      data-visible={started && visible}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
