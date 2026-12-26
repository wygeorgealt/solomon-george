import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "lime" | "vibrant" | "deep" | "white" | "black";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
}

interface ButtonAsAction extends BaseProps {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

type RetroButtonProps = ButtonAsLink | ButtonAsAction;

const variantStyles: Record<Variant, string> = {
  lime: "bg-[#FFC400] text-black",
  vibrant: "bg-[#00BFAE] text-black",
  deep: "bg-[#2347F5] text-white",
  white: "bg-white text-black",
  black: "bg-black text-[#FFC400]",
};

const baseClasses =
  "retro-press retro-shadow-sm inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-black px-6 py-2.5 text-[15px] font-bold leading-none select-none cursor-pointer";

export function RetroButton({
  variant = "lime",
  children,
  className = "",
  ...props
}: RetroButtonProps) {
  const classes = `${baseClasses} ${variantStyles[variant]} ${className}`;

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
