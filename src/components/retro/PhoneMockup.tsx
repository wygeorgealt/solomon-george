import Image from "next/image";
import { publicAssetPath } from "@/lib/publicAssetPath";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Sleek realistic iPhone bezel inspired by editorial product showcases.
 * Intentionally omits any synthetic Dynamic Island overlay so:
 * - iPhone 17 screenshots (Skeeme) display their native Dynamic Island cleanly.
 * - iPhone 16e screenshots (Setorial) keep their native status bar unobstructed.
 */
export function PhoneFrame({
  src,
  alt,
  className = "",
  sizes = "(max-width: 640px) 45vw, 240px",
  priority = false,
}: PhoneFrameProps) {
  return (
    <div
      className={`relative aspect-[9/19.5] rounded-[2.2rem] bg-gradient-to-b from-[#3A3A3C] via-[#1C1C1E] to-[#2C2C2E] p-[5px] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.22)] ring-1 ring-white/25 sm:rounded-[2.5rem] sm:p-[6px] ${className}`}
    >
      {/* Left hardware buttons (Action + Volume) */}
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[15%] h-[4.5%] w-[2.5px] rounded-l-sm bg-[#2C2C2E]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[23%] h-[8%] w-[2.5px] rounded-l-sm bg-[#2C2C2E]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[33%] h-[8%] w-[2.5px] rounded-l-sm bg-[#2C2C2E]"
      />
      {/* Right hardware button (Power) */}
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-[25%] h-[11%] w-[2.5px] rounded-r-sm bg-[#2C2C2E]"
      />

      {/* Inner black glass bezel */}
      <div className="relative h-full w-full overflow-hidden rounded-[1.85rem] bg-black p-[2px] sm:rounded-[2.1rem]">
        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-white sm:rounded-[1.95rem]">
          <Image
            src={publicAssetPath(src)}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

interface PhonePairShowcaseProps {
  title: string;
  screenshots: string[];
  className?: string;
}

/**
 * Koyo-inspired two-phone editorial pairing:
 * Upright hero phone in front, second screen angled slightly behind it.
 */
export function PhonePairShowcase({
  title,
  screenshots,
  className = "",
}: PhonePairShowcaseProps) {
  const [frontSrc, backSrc] = screenshots;
  if (!frontSrc) return null;

  return (
    <div
      className={`relative flex min-h-[360px] w-full items-center justify-center overflow-hidden px-4 py-8 sm:min-h-[450px] sm:px-6 ${className}`}
    >
      <div className="relative flex w-full max-w-[420px] items-center justify-center">
        <div className="relative z-20 w-[52%] max-w-[225px] -translate-x-2 sm:-translate-x-3">
          <PhoneFrame
            src={frontSrc}
            alt={`${title} main app screen`}
            sizes="(max-width: 768px) 44vw, 225px"
          />
        </div>
        {backSrc ? (
          <div className="relative z-10 -ml-10 w-[47%] max-w-[205px] translate-y-2 rotate-[7deg] sm:-ml-12">
            <PhoneFrame
              src={backSrc}
              alt={`${title} secondary app screen`}
              sizes="(max-width: 768px) 40vw, 205px"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface PhoneTrioShowcaseProps {
  title: string;
  screenshots: string[];
  className?: string;
  priorityFirst?: boolean;
}

/**
 * Three-phone fanned showcase using realistic iPhone frames.
 * Breaks slightly past top/bottom card bounds on desktop for a dynamic editorial pop.
 */
export function PhoneTrioShowcase({
  title,
  screenshots,
  className = "",
  priorityFirst = false,
  breakout = false,
  preFramed = false,
}: PhoneTrioShowcaseProps & { breakout?: boolean; preFramed?: boolean }) {
  const items = screenshots.slice(0, 3);
  if (!items.length) return null;

  return (
    <div
      className={`relative z-10 flex w-full items-center justify-center px-2 sm:px-4 ${
        breakout
          ? "min-h-[340px] py-4 sm:-my-10 sm:min-h-[500px] sm:py-0"
          : "min-h-[360px] py-6 sm:min-h-[480px]"
      } ${className}`}
    >
      {items.map((src, index) => {
        const pose =
          index === 0
            ? "z-10 -mr-6 -rotate-[6deg] translate-y-4 w-[35%] max-w-[215px] sm:-mr-10 sm:max-w-[240px]"
            : index === 1
              ? breakout
                ? "z-20 -translate-y-1 w-[40%] max-w-[245px] sm:scale-[1.06] sm:max-w-[268px]"
                : "z-20 -translate-y-2 w-[39%] max-w-[245px] sm:max-w-[275px]"
              : "z-10 -ml-6 rotate-[6deg] translate-y-4 w-[35%] max-w-[215px] sm:-ml-10 sm:max-w-[240px]";

        return (
          <div key={src} className={`relative ${pose}`}>
            {preFramed ? (
              <div className="relative aspect-[1/2.03] w-full">
                <Image
                  src={publicAssetPath(src)}
                  alt={`${title} mobile app screen ${index + 1}`}
                  fill
                  priority={priorityFirst && index === 1}
                  sizes="(max-width: 640px) 40vw, 275px"
                  className="object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.3)]"
                />
              </div>
            ) : (
              <PhoneFrame
                src={src}
                alt={`${title} mobile app screen ${index + 1}`}
                priority={priorityFirst && index === 1}
                sizes="(max-width: 640px) 40vw, 275px"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
