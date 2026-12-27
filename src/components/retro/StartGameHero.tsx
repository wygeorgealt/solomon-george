"use client";

import Image from "next/image";
import { MotionReveal } from "./MotionReveal";
import { motion, useReducedMotion } from "framer-motion";
import { RetroButton } from "@/components/retro/RetroButton";
import {
  LightningDoodle,
  StarSticker,
  ZigZagDoodle,
} from "@/components/retro/Scribbles";
import { profile } from "@/data/portfolio";
import { useVisitorName } from "@/components/retro/VisitorExperience";
import { publicAssetPath } from "@/lib/publicAssetPath";

export function StartGameHero() {
  const shouldReduceMotion = useReducedMotion();
  const visitorName = useVisitorName();

  return (
    <section className="bg-retro-tiles relative overflow-hidden border-b-2 border-black">
      {/* Floating retro scribbles */}
      <motion.div
        aria-hidden="true"
        className="hidden md:block absolute left-8 bottom-12"
        animate={shouldReduceMotion ? undefined : { rotate: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ZigZagDoodle color="#FF5537" className="h-5 w-16" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="hidden md:block absolute right-10 top-10"
        animate={
          shouldReduceMotion ? undefined : { y: [0, 6, 0], rotate: [0, -6, 0] }
        }
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <StarSticker color="#F49BC1" className="h-9 w-9" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="hidden lg:block absolute right-12 bottom-12"
        animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <LightningDoodle className="h-8 w-8" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Taped Polaroid Portrait (inspired by rashedatjinadu.com) */}
          <MotionReveal variant="photo" delay={0.2} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              {/* Offset retro backing card */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 border-2 border-black bg-[#F49BC1]"
              />

              {/* Tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-4 left-1/2 z-20 h-8 w-28 -translate-x-1/2 -rotate-2 border border-black/25 bg-white/80 shadow-sm backdrop-blur-[2px]"
              />

              {/* Polaroid frame */}
              <figure className="relative z-10 -rotate-1 border-2 border-black bg-white p-3.5 shadow-[6px_6px_0_#111] sm:p-4">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-black/15 bg-[#f4f4f4]">
                  <Image
                    src={publicAssetPath("/about/george-home-portrait.jpeg")}
                    alt="Portrait of Solomon George"
                    fill
                    priority
                    sizes="(max-width: 640px) 85vw, 370px"
                    className="object-cover object-top"
                  />
                </div>
              </figure>
            </div>
          </MotionReveal>

          {/* Right: Editorial headline, bio & dual CTAs */}
          <MotionReveal delay={0.26} className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-[#FFC400] px-4 py-1.5 font-mono text-xs font-bold text-black retro-shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full border border-black bg-[#00BFAE]" />
              PLAYER 01 // {visitorName.toUpperCase()}
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-black tracking-[-0.03em] leading-[1.06] text-[#0F1717]">
              I Build Mobile Apps With A Little More Thought And A Lot More
              Personality
            </h1>

            <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg font-normal leading-relaxed text-black/80">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <RetroButton href="/work" variant="black">
                View My Work
              </RetroButton>
              <RetroButton href="/contact" variant="white">
                Get In Touch
              </RetroButton>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
