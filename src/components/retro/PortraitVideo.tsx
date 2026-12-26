"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useVisitorName } from "@/components/retro/VisitorExperience";
import { publicAssetPath } from "@/lib/publicAssetPath";

interface PortraitVideoProps {
  src?: string;
  poster?: string;
  label?: string;
}

async function tryPlay(video: HTMLVideoElement) {
  try {
    await video.play();
    return true;
  } catch (error) {
    if (!(error instanceof DOMException && error.name === "NotAllowedError")) {
      console.error("Portrait video playback failed.", error);
    }
    return false;
  }
}

export function PortraitVideo({
  src = "/about/george-portrait-2.mp4",
  poster = "/about/george-portrait-sunglasses.jpg",
  label = "A short, muted portrait video of George.",
}: PortraitVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const visitorName = useVisitorName();
  const [showPlayButton, setShowPlayButton] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !visitorName || prefersReducedMotion !== false) return;

    let isMounted = true;
    void tryPlay(video).then((played) => {
      if (isMounted) setShowPlayButton(!played);
    });

    return () => {
      isMounted = false;
      video.pause();
    };
  }, [prefersReducedMotion, visitorName]);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    void tryPlay(video).then((played) => setShowPlayButton(!played));
  };

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={publicAssetPath(src)}
        poster={publicAssetPath(poster)}
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        className="h-full w-full object-cover object-center grayscale"
      />
      {showPlayButton ? (
        <button
          type="button"
          aria-label="Play portrait video"
          onClick={handlePlay}
          className="retro-press absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black bg-[#FFC400] text-black shadow-[3px_3px_0_#111]"
        >
          <Play aria-hidden="true" className="h-5 w-5 fill-current" />
        </button>
      ) : null}
    </div>
  );
}
