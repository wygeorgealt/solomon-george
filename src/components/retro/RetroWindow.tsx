import type { ReactNode } from "react";

interface RetroWindowProps {
  titleId: string;
  badge?: string;
  headerBg?: "white" | "lime" | "vibrant" | "deep";
  shadow?: "md" | "lg";
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

const headerBgMap = {
  white: "bg-white text-black",
  lime: "bg-[#FFC400] text-black",
  vibrant: "bg-[#00BFAE] text-black",
  deep: "bg-[#2347F5] text-white",
};

export function RetroWindow({
  titleId,
  badge,
  headerBg = "lime",
  shadow = "md",
  children,
  className = "",
  bodyClassName = "",
}: RetroWindowProps) {
  const shadowClass = shadow === "lg" ? "retro-shadow-lg" : "retro-shadow-md";

  return (
    <section
      className={`overflow-hidden rounded-2xl border-[1.5px] border-black bg-white ${shadowClass} ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-3 border-b-[1.5px] border-black px-5 py-3 ${headerBgMap[headerBg]}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-black bg-white inline-block" />
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-black bg-[#FFC400] inline-block" />
          </div>
          <span className="font-mono text-xs font-semibold tracking-tight truncate">
            {titleId}
          </span>
        </div>
        {badge ? (
          <span className="rounded-full font-mono text-[11px] font-semibold border-[1.5px] border-black bg-white text-black px-2.5 py-0.5 shrink-0">
            {badge}
          </span>
        ) : null}
      </div>
      <div className={`bg-white ${bodyClassName}`}>{children}</div>
    </section>
  );
}
