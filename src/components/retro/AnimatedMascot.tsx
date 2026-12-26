"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { publicAssetPath } from "@/lib/publicAssetPath";

type FlipbookAsset = { id: string; p?: string };
type FlipbookLayer = { refId?: string; ip: number; op: number };
type FlipbookData = {
  fr: number;
  ip: number;
  op: number;
  assets: FlipbookAsset[];
  layers: FlipbookLayer[];
};

export function AnimatedMascot({
  animationUrl,
  fallbackUrl,
  alt,
  className,
}: {
  animationUrl: string;
  fallbackUrl: string;
  alt: string;
  className?: string;
}) {
  const [frames, setFrames] = useState<string[]>([]);
  const [frameIndex, setFrameIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    fetch(publicAssetPath(animationUrl), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Mascot animation could not load.");
        return response.json() as Promise<FlipbookData>;
      })
      .then((animation) => {
        const assets = new Map(animation.assets.map((asset) => [asset.id, asset.p]));
        const timeline = Array.from(
          { length: Math.max(0, animation.op - animation.ip) },
          (_, offset) => {
            const frame = animation.ip + offset;
            const activeLayer = animation.layers.find(
              (layer) => frame >= layer.ip && frame < layer.op,
            );
            return activeLayer?.refId ? assets.get(activeLayer.refId) : undefined;
          },
        ).filter((source): source is string => Boolean(source));

        if (timeline.length) setFrames(timeline);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
      });

    return () => controller.abort();
  }, [animationUrl]);

  useEffect(() => {
    if (shouldReduceMotion || frames.length < 2) return;
    const frameDuration = 1000 / 24;
    const timer = window.setInterval(() => {
      setFrameIndex((index) => (index + 1) % frames.length);
    }, frameDuration);

    return () => window.clearInterval(timer);
  }, [frames.length, shouldReduceMotion]);

  const source = frames[frameIndex] ?? fallbackUrl;

  return (
    <Image
      src={publicAssetPath(source)}
      width={360}
      height={360}
      alt={alt}
      unoptimized
      className={className}
    />
  );
}

export function AnimatedMascotVideo({
  sources,
  poster,
  alt,
  className,
}: {
  sources: { src: string; type: string }[];
  poster: string;
  alt: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <video
      aria-label={alt}
      autoPlay={!shouldReduceMotion}
      muted
      loop
      playsInline
      preload={shouldReduceMotion ? "none" : "metadata"}
      poster={publicAssetPath(poster)}
      className={className}
    >
      {sources.map((source) => (
        <source key={source.src} src={publicAssetPath(source.src)} type={source.type} />
      ))}
    </video>
  );
}
