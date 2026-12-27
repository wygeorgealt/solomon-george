import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RetroButton } from "@/components/retro/RetroButton";
import { RetroWindow } from "@/components/retro/RetroWindow";
import { MotionReveal } from "@/components/retro/MotionReveal";
import { StartGameHero } from "@/components/retro/StartGameHero";
import { ServiceFeatureList } from "@/components/retro/ServiceFeatureList";
import {
  AnimatedMascot,
  AnimatedMascotVideo,
} from "@/components/retro/AnimatedMascot";
import {
  ScribbleUnderline,
  StarSticker,
} from "@/components/retro/Scribbles";
import { PhoneTrioShowcase } from "@/components/retro/PhoneMockup";
import {
  profile,
  caseStudies,
  serviceRates,
} from "@/data/portfolio";
import { VisitorName } from "@/components/retro/VisitorExperience";

const projectCovers = [
  { background: "bg-[#FF8A24]", shape: "border-[#2347F5]" },
  { background: "bg-[#2347F5]", shape: "border-[#FFC400]" },
  { background: "bg-[#FFC400]", shape: "border-[#00BFAE]" },
];

function ProjectMedia({
  study,
  index,
}: {
  study: (typeof caseStudies)[number];
  index: number;
}) {
  const cover = projectCovers[index % projectCovers.length];

  const showcaseShots = study.framedScreenshots?.length
    ? study.framedScreenshots
    : study.screenshots;

  if (showcaseShots?.length) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-visible bg-transparent">
        <PhoneTrioShowcase
          title={study.title}
          screenshots={showcaseShots}
          breakout
          preFramed={Boolean(study.framedScreenshots?.length)}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex aspect-[1.12/1] items-center justify-center overflow-hidden rounded-2xl border-2 border-black ${cover.background}`}>
      <div className={`absolute -right-9 -top-12 h-48 w-48 rounded-full border-[24px] ${cover.shape} opacity-50`} />
      {study.slug === "setorial" ? (
        <AnimatedMascot
          animationUrl="/mascots/setorial-idle.json"
          fallbackUrl="/mascots/setorial-mascot.png"
          alt="Setorial’s lion mascot"
          className="relative z-10 h-[88%] w-[74%] object-contain"
        />
      ) : study.slug === "skeeme" ? (
        <div className="relative z-10 aspect-square w-[64%] overflow-hidden mix-blend-screen">
          <AnimatedMascotVideo
            alt="Skeeme’s lightbulb mascot encouraging the learner"
            poster="/mascots/skeeme-poster.png"
            sources={[
              { src: "/mascots/skeeme-encourages-ios.mov", type: "video/quicktime" },
              { src: "/mascots/skeeme-encourages.mp4", type: "video/mp4" },
            ]}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-8">
          <span className="font-mono text-xs font-bold">UNIVERSITY / CAMPUS</span>
          <span className="text-5xl font-black tracking-[-0.06em] sm:text-7xl">Makar</span>
        </div>
      )}
      {study.slug === "skeeme" ? (
        <span className="absolute bottom-4 left-4 z-20 rounded-full border-2 border-black bg-[#FFC400] px-3 py-1 font-mono text-[11px] font-bold text-black">
          In progress
        </span>
      ) : null}
    </div>
  );
}

function StoreMark({ label }: { label: string }) {
  if (label === "App Store") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0">
      <path
        fill="#4285F4"
        d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z"
      />
      <path
        fill="#FBBC04"
        d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z"
      />
      <path
        fill="#34A853"
        d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"
      />
      <path
        fill="#EA4335"
        d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* Interactive Gamified Retro Hero */}
      <StartGameHero />

      {/* Full-width arcade-blue quest ticker */}
      <section
        aria-label="Equipped stack"
        className="w-full border-b-2 border-black bg-[#2347F5] py-4 text-white"
      >
        <MotionReveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 sm:px-8">
          {[
            "React Native",
            "Expo",
            "Go",
            "PostgreSQL",
            "TypeScript",
            "Next.js",
            "Tailwind CSS",
            "Superwall",
            "Framer Motion",
          ].map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs sm:text-sm font-semibold tracking-tight"
            >
              {tech}
            </span>
          ))}
        </MotionReveal>
      </section>

      {/* Player Stats + Overlapping Multi-Color Badges */}
      <section className="w-full border-y-2 border-black bg-[#00BFAE] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <MotionReveal className="md:col-span-7 space-y-4">
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.1] text-[#0F1717]">
                Every build begins with a problem worth{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">solving.</span>
                  <ScribbleUnderline
                    color="#2347F5"
                    className="absolute -bottom-1 left-0"
                  />
                </span>
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-black/70">
                I like turning rough ideas into clear, characterful products—then
                sharing the sketches, experiments, and little details that get
                them there.
              </p>
            </MotionReveal>

            <MotionReveal variant="photo" delay={0.08} className="md:col-span-5 flex items-center justify-center">
              <div className="relative flex items-center">
                <div className="z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-black bg-[#FFC400] text-black retro-shadow-md">
                  <span className="text-3xl font-black tabular-nums leading-none">
                    BUILD
                  </span>
                  <span className="mt-1.5 font-mono text-[11px] font-bold text-black/80">
                    IN PROGRESS
                  </span>
                </div>
                <div className="-ml-6 mt-12 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-black bg-[#2347F5] text-white retro-shadow-md">
                  <span className="text-3xl font-black tabular-nums leading-none">
                    NEXT
                  </span>
                  <span className="mt-1.5 font-mono text-[11px] font-bold text-white/90">
                    SMALL ITERATION
                  </span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Choose Your Power-Up (Cards on Cards) */}
      <section
        id="hire-me"
        aria-labelledby="services-heading"
        className="w-full border-y-2 border-black bg-[#FF5537] py-16 sm:py-20 scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MotionReveal>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2
              id="services-heading"
              className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.1]"
            >
              Ways we can work
            </h2>
          </div>
        </MotionReveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {serviceRates.map((service, index) => (
            <MotionReveal key={service.id} variant="card" delay={0.06 * (index % 3)}>
              <RetroWindow
                titleId={service.id}
                badge={service.term}
                headerBg={service.headerBg}
                shadow="lg"
                className="h-full"
                bodyClassName="flex h-full flex-col p-6 text-black sm:p-8"
              >
                <div className="flex h-full flex-col">
                  <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-black/75 sm:text-base">
                    {service.description}
                  </p>

                  <ServiceFeatureList features={service.features} />

                  <div className="mt-auto border-t-2 border-black/15 pb-8 pt-6">
                    <p className="font-mono text-xs font-bold tracking-wide">
                      {service.priceLabel}
                    </p>
                    <p className="mt-1 font-display text-4xl font-black tracking-[-0.04em] tabular-nums sm:text-5xl">
                      {service.price}
                    </p>
                  </div>
                </div>
              </RetroWindow>
            </MotionReveal>
          ))}
        </div>
        </div>
      </section>

      {/* Selected projects */}
      <section
        id="select-stage"
        aria-labelledby="work-heading"
        className="w-full border-y-2 border-black bg-[#2347F5] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl space-y-3">
              <h2
                id="work-heading"
                className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-white"
              >
                Latest product / build
              </h2>
            </div>
            <RetroButton href="/work" variant="white">
              View all work
            </RetroButton>
          </div>
        </MotionReveal>

        <div className="space-y-16 sm:space-y-24 py-4 sm:py-8">
          {caseStudies.filter((study) => study.slug === "setorial" || study.slug === "skeeme").map((study, index) => {
            const isReversed = index % 2 === 1;
            return (
              <MotionReveal key={study.slug} variant="card" delay={0.06 * (index % 3)}>
                <article
                  className={`relative grid gap-0 overflow-visible rounded-3xl border-2 border-black bg-white text-black shadow-[5px_5px_0_#111] md:items-center ${
                    isReversed
                      ? "md:grid-cols-[1.18fr_0.82fr]"
                      : "md:grid-cols-[0.82fr_1.18fr]"
                  }`}
                >
                  <div className={`p-6 sm:p-8 lg:p-10 ${isReversed ? "md:order-2" : ""}`}>
                    <h3 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">{study.title}</h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg">{study.tagline}</p>

                    <div className="mt-6 grid gap-4 border-t-2 border-black/10 pt-5">
                      <div>
                        <p className="font-mono text-[11px] font-bold text-black/55">My role</p>
                        <p className="mt-1 text-sm font-bold">{study.role}</p>
                      </div>
                    </div>

                    <div className="mt-7 space-y-4">
                      {study.storeLinks?.length ? (
                        <div className="space-y-2">
                          <p className="font-mono text-xs font-bold text-black/60">
                            Available on
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {study.storeLinks.map((store) => (
                              <a
                                key={store.label}
                                href={store.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[58px] items-center gap-3 rounded-lg border-2 border-black bg-white px-3.5 py-2 text-black shadow-[2px_2px_0_#111] transition-colors hover:bg-[#FFF2C7]"
                              >
                                <StoreMark label={store.label} />
                                <span className="flex flex-col leading-tight">
                                  <span className="text-[10px] font-medium">
                                    {store.label === "App Store" ? "Download on the" : "Get it on"}
                                  </span>
                                  <span className="text-base font-bold">{store.label}</span>
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      <Link
                        href={`/work/${study.slug}`}
                        className="retro-press inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-black bg-[#FFC400] px-4 py-2 text-sm font-black text-black"
                      >
                        View case study
                        <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                      </Link>
                    </div>
                  </div>

                  <div className={`${isReversed ? "md:order-1" : ""}`}>
                    <ProjectMedia study={study} index={index} />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
        </div>
      </section>

      {/* Bubblegum-pink player feedback band */}
      <section
        id="build-log"
        aria-labelledby="build-log-heading"
        className="w-full border-y-2 border-black bg-[#F49BC1] py-20 scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          <MotionReveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                id="build-log-heading"
                className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-none text-black"
              >
                The work is still unfolding
              </h2>
              <StarSticker color="#FFC400" className="h-9 w-9" />
            </div>
          </MotionReveal>

          <div className="grid gap-8 md:grid-cols-2">
            <MotionReveal>
              <div className="max-w-3xl rounded-3xl border-2 border-black bg-white p-7 sm:p-9 retro-shadow-md">
                <p className="text-lg sm:text-xl font-medium leading-relaxed text-black/85">
                  This portfolio is a snapshot, not a finish line. I’m making
                  things, learning in public, and adding the useful bits as each
                  project takes shape.
                </p>
                <p className="mt-4 font-mono text-xs font-bold text-[#2347F5]">
                  DEV LOG // MORE SOON
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Insert Coin / New Quest CTA */}
      <section className="w-full border-y-2 border-black bg-[#00BFAE] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <MotionReveal>
          <div className="rounded-3xl border-2 border-black bg-[#2347F5] p-8 sm:p-12 text-white retro-shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-4xl font-black tracking-[-0.02em] leading-tight">
                Got a good problem to solve, <VisitorName />?
              </h2>
              <p className="text-sm sm:text-base text-white/85">
                I’m up for comparing notes, hearing what you’re building, or
                teaming up on a thoughtful mobile or web product.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <RetroButton href="/contact" variant="lime">
                Say hello
              </RetroButton>
              <RetroButton href={profile.bookingUrl} external variant="white">
                Book a Call
              </RetroButton>
            </div>
          </div>
          </MotionReveal>
        </div>
      </section>
    </main>
  );
}
