"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const screenModes = [
  { id: "heart", label: "LVL 99 // READY", bg: "#2846F7" },
  { id: "build", label: "BUILDING // 60FPS", bg: "#274245" },
  { id: "play", label: "PRESS START!", bg: "#EE3E23" },
] as const;

export function RetroDeskIllustration() {
  const [modeIndex, setModeIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const mode = screenModes[modeIndex];

  const cycleMode = () => {
    setModeIndex((prev) => (prev + 1) % screenModes.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-[490px] select-none">
      {/* Interactive mode pill */}
      <div className="mb-3 flex items-center justify-center lg:justify-end">
        <button
          type="button"
          onClick={cycleMode}
          className="retro-press retro-shadow-sm inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#DFD6AE] px-3.5 py-1 font-mono text-xs font-bold text-black cursor-pointer"
        >
          <span
            className="h-2.5 w-2.5 rounded-full border border-black"
            style={{ backgroundColor: mode.bg }}
          />
          {mode.label} · Click CRT
        </button>
      </div>

      <motion.div
        onClick={cycleMode}
        className="cursor-pointer"
        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      >
        <svg
          viewBox="0 0 500 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Interactive multi-color retro CRT computer desk with cactus, floppy disks, alarm clock, and scribble notebook"
        >
          {/* Desk surface */}
          <rect
            x="16"
            y="222"
            width="468"
            height="122"
            rx="24"
            fill="#F68C3B"
            stroke="#000000"
            strokeWidth="2.5"
          />

          {/* Cactus on Left */}
          <g transform="translate(52, 108)">
            <ellipse cx="32" cy="112" rx="28" ry="8" fill="#000000" />
            <path
              d="M12 78H52L46 112H18L12 78Z"
              fill="#EE3E23"
              stroke="#000000"
              strokeWidth="2"
            />
            <rect
              x="8"
              y="72"
              width="48"
              height="10"
              rx="3"
              fill="#274245"
              stroke="#000000"
              strokeWidth="2"
            />
            {/* Cactus body */}
            <rect
              x="22"
              y="22"
              width="20"
              height="52"
              rx="10"
              fill="#57BC68"
              stroke="#000000"
              strokeWidth="2"
            />
            <path
              d="M22 48C10 48 8 34 14 28C18 24 22 30 22 38"
              fill="#57BC68"
              stroke="#000000"
              strokeWidth="2"
            />
            <path
              d="M42 42C54 42 56 26 50 20C46 16 42 22 42 32"
              fill="#57BC68"
              stroke="#000000"
              strokeWidth="2"
            />
            {/* Pink flower */}
            <circle cx="32" cy="18" r="6" fill="#F49BC1" stroke="#000" strokeWidth="1.8" />
          </g>

          {/* Monitor Stand */}
          <rect
            x="212"
            y="168"
            width="72"
            height="18"
            fill="#F49BC1"
            stroke="#000000"
            strokeWidth="2"
          />

          {/* CRT Monitor Shadow */}
          <rect x="148" y="16" width="204" height="158" rx="22" fill="#000000" />
          {/* CRT Monitor Casing */}
          <rect
            x="142"
            y="10"
            width="204"
            height="158"
            rx="22"
            fill="#DFD6AE"
            stroke="#000000"
            strokeWidth="2.5"
          />

          {/* Top multi-color dots */}
          <circle cx="216" cy="24" r="3.5" fill="#F49BC1" stroke="#000" strokeWidth="1.2" />
          <circle cx="232" cy="24" r="3.5" fill="#57BC68" stroke="#000" strokeWidth="1.2" />
          <circle cx="248" cy="24" r="3.5" fill="#2846F7" stroke="#000" strokeWidth="1.2" />
          <circle cx="264" cy="24" r="3.5" fill="#F68C3B" stroke="#000" strokeWidth="1.2" />

          {/* CRT Screen */}
          <rect
            x="166"
            y="34"
            width="156"
            height="112"
            rx="18"
            fill={mode.bg}
            stroke="#000000"
            strokeWidth="2.5"
          />

          {/* Screen specular highlight */}
          <path
            d="M178 118C178 128 184 134 196 134"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M288 44C302 44 308 50 308 62"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Dynamic CRT Screen Content */}
          {mode.id === "heart" ? (
            <motion.g
              transform="translate(212, 60)"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [1, 1.07, 1] }
              }
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="8" y="0" width="16" height="8" fill="#EE3E23" />
              <rect x="40" y="0" width="16" height="8" fill="#EE3E23" />
              <rect x="0" y="8" width="64" height="16" fill="#EE3E23" />
              <rect x="8" y="24" width="48" height="8" fill="#EE3E23" />
              <rect x="16" y="32" width="32" height="8" fill="#EE3E23" />
              <rect x="24" y="40" width="16" height="8" fill="#EE3E23" />
            </motion.g>
          ) : mode.id === "build" ? (
            <g transform="translate(192, 62)">
              <rect x="0" y="0" width="104" height="12" rx="4" fill="#DFD6AE" />
              <rect x="0" y="22" width="76" height="12" rx="4" fill="#57BC68" />
              <rect x="0" y="44" width="88" height="12" rx="4" fill="#F49BC1" />
            </g>
          ) : (
            <g transform="translate(218, 56)">
              <polygon
                points="28,0 10,32 24,32 18,56 44,22 28,22"
                fill="#DFD6AE"
                stroke="#000"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Sparkle stickers */}
          <path
            d="M154 34L156.5 40.5L163 43L156.5 45.5L154 52L151.5 45.5L145 43L151.5 40.5L154 34Z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="1.5"
          />
          <circle cx="332" cy="36" r="9" fill="#57BC68" stroke="#000" strokeWidth="1.5" />

          {/* Desktop Tower */}
          <rect x="144" y="186" width="212" height="58" rx="10" fill="#000000" />
          <rect
            x="138"
            y="180"
            width="212"
            height="58"
            rx="10"
            fill="#DFD6AE"
            stroke="#000000"
            strokeWidth="2.5"
          />
          <rect
            x="148"
            y="188"
            width="36"
            height="42"
            rx="6"
            fill="#2846F7"
            stroke="#000000"
            strokeWidth="2"
          />
          <circle cx="166" cy="200" r="7" fill="#57BC68" stroke="#000" strokeWidth="1.5" />
          <circle cx="166" cy="218" r="7" fill="#F49BC1" stroke="#000" strokeWidth="1.5" />
          <rect
            x="248"
            y="196"
            width="82"
            height="10"
            rx="4"
            fill="#EE3E23"
            stroke="#000000"
            strokeWidth="1.8"
          />
          <line x1="196" y1="218" x2="332" y2="218" stroke="#000" strokeWidth="1.8" />
          <line x1="196" y1="226" x2="332" y2="226" stroke="#000" strokeWidth="1.8" />

          {/* Taped Sticky Note with Smiley */}
          <motion.g
            transform="translate(152, 140) rotate(-8)"
            animate={shouldReduceMotion ? undefined : { rotate: [-8, -5, -8] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect
              x="0"
              y="0"
              width="48"
              height="48"
              rx="6"
              fill="#F68C3B"
              stroke="#000000"
              strokeWidth="2"
            />
            <rect x="14" y="-6" width="20" height="9" rx="2" fill="#F49BC1" stroke="#000" strokeWidth="1.5" />
            <circle cx="24" cy="25" r="13" fill="none" stroke="#000000" strokeWidth="2" />
            <circle cx="19.5" cy="22" r="1.8" fill="#000000" />
            <circle cx="28.5" cy="22" r="1.8" fill="#000000" />
            <path
              d="M18.5 27C20 30.5 28 30.5 29.5 27"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Keyboard */}
          <rect x="160" y="256" width="176" height="54" rx="10" fill="#000000" />
          <rect
            x="154"
            y="250"
            width="176"
            height="54"
            rx="10"
            fill="#DFD6AE"
            stroke="#000000"
            strokeWidth="2.5"
          />
          <rect
            x="166"
            y="260"
            width="104"
            height="24"
            rx="4"
            fill="#2846F7"
            stroke="#000000"
            strokeWidth="1.8"
          />
          <rect
            x="278"
            y="260"
            width="40"
            height="24"
            rx="4"
            fill="#57BC68"
            stroke="#000000"
            strokeWidth="1.8"
          />
          <rect
            x="194"
            y="290"
            width="72"
            height="8"
            rx="4"
            fill="#EE3E23"
            stroke="#000000"
            strokeWidth="1.8"
          />

          {/* Mouse */}
          <path
            d="M350 212C384 212 384 248 402 270"
            stroke="#DFD6AE"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="406" cy="294" rx="22" ry="28" fill="#000000" />
          <ellipse
            cx="402"
            cy="290"
            rx="22"
            ry="28"
            fill="#DFD6AE"
            stroke="#000000"
            strokeWidth="2.2"
          />
          <line x1="402" y1="262" x2="402" y2="282" stroke="#000" strokeWidth="2" />
          <line x1="381" y1="282" x2="423" y2="282" stroke="#000" strokeWidth="2" />

          {/* Stacked Floppy Disks Left */}
          <g transform="translate(36, 224) rotate(-14)">
            <rect x="3" y="3" width="52" height="56" rx="6" fill="#000000" />
            <rect x="0" y="0" width="52" height="56" rx="6" fill="#2846F7" stroke="#000" strokeWidth="2" />
            <rect x="12" y="0" width="28" height="20" rx="2" fill="#EE3E23" stroke="#000" strokeWidth="1.8" />
            <rect x="8" y="28" width="36" height="22" rx="3" fill="#57BC68" stroke="#000" strokeWidth="1.8" />
          </g>
          <g transform="translate(64, 254) rotate(8)">
            <rect x="3" y="3" width="48" height="52" rx="6" fill="#000000" />
            <rect x="0" y="0" width="48" height="52" rx="6" fill="#F49BC1" stroke="#000" strokeWidth="2" />
            <rect x="11" y="0" width="26" height="18" rx="2" fill="#FFFFFF" stroke="#000" strokeWidth="1.8" />
            <rect x="8" y="26" width="32" height="20" rx="3" fill="#2846F7" stroke="#000" strokeWidth="1.8" />
          </g>

          {/* Retro Alarm Clock Right */}
          <g transform="translate(390, 140)">
            <circle cx="22" cy="6" r="10" fill="#57BC68" stroke="#000" strokeWidth="2" />
            <circle cx="56" cy="6" r="10" fill="#2846F7" stroke="#000" strokeWidth="2" />
            <circle cx="42" cy="36" r="30" fill="#000000" />
            <circle cx="39" cy="33" r="30" fill="#F49BC1" stroke="#000" strokeWidth="2.2" />
            <circle cx="39" cy="33" r="21" fill="#FFFFFF" stroke="#000" strokeWidth="1.8" />
            <line x1="39" y1="33" x2="39" y2="18" stroke="#000" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="39" y1="33" x2="49" y2="39" stroke="#EE3E23" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
