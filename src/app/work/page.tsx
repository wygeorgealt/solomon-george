import { ArrowDown, ArrowUpRight, Building2 } from "lucide-react";
import { RetroWindow } from "@/components/retro/RetroWindow";
import { RetroButton } from "@/components/retro/RetroButton";
import { MotionReveal } from "@/components/retro/MotionReveal";
import { PhoneTrioShowcase } from "@/components/retro/PhoneMockup";
import { caseStudies, type CaseStudy } from "@/data/portfolio";
import { VisitorName } from "@/components/retro/VisitorExperience";

const stageColors: Record<CaseStudy["accent"], string> = {
  lime: "bg-[#FFC400]",
  vibrant: "bg-[#00BFAE]",
  deep: "bg-[#F49BC1]",
};

function CampusIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex min-h-[320px] items-center justify-center sm:min-h-[410px]"
    >
      <div className="relative flex aspect-square w-52 flex-col justify-between border-2 border-black bg-white p-5 shadow-[7px_7px_0_#111] sm:w-60">
        <Building2 className="h-20 w-20" strokeWidth={1.5} />
        <div className="grid grid-cols-3 gap-2">
          <span className="h-7 border-2 border-black bg-[#FFC400]" />
          <span className="h-7 border-2 border-black bg-[#F49BC1]" />
          <span className="h-7 border-2 border-black bg-[#00BFAE]" />
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({
  study,
  className,
}: {
  study: CaseStudy;
  className: string;
}) {
  const screenshots = (study.framedScreenshots?.length
    ? study.framedScreenshots
    : study.screenshots
  )?.slice(0, 3) ?? [];

  return (
    <div
      className={`relative min-h-[360px] overflow-hidden sm:min-h-[460px] ${
        screenshots.length > 0 ? "bg-white" : stageColors[study.accent]
      } ${className}`}
    >
      {screenshots.length > 0 ? (
        <PhoneTrioShowcase
          title={study.title}
          screenshots={screenshots}
          preFramed={Boolean(study.framedScreenshots?.length)}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-14 h-52 w-52 rounded-full border-[18px] border-black/10 sm:h-64 sm:w-64"
          />
          <CampusIllustration />
        </>
      )}
    </div>
  );
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#2347F5] pb-16 text-white">
      <div className="mx-auto max-w-6xl space-y-8 px-4 pt-8 sm:space-y-10 sm:px-8 sm:pt-12">
        <MotionReveal>
          <RetroWindow
            titleId="WORK // PROJECTS"
            badge={`${caseStudies.length} CASE STUDIES`}
            headerBg="lime"
            shadow="lg"
            bodyClassName="p-0"
          >
            <div className="grid md:grid-cols-[1fr_0.48fr]">
              <div className="p-6 text-black sm:p-8">
                <h1 className="font-display text-3xl leading-tight tracking-[-0.03em] sm:text-5xl">
                  Builds, experiments, and notes
                </h1>
                <p className="mt-3 font-mono text-sm font-bold text-[#2347F5]">
                  Your quest log, <VisitorName />.
                </p>
                <p className="mt-2 max-w-2xl text-base font-medium leading-relaxed text-black/85">
                  A few things I’ve been making and thinking through. Some are
                  still taking shape; each page shares the idea, the decisions,
                  and what I’m learning as I go.
                </p>
              </div>
              <div className="relative flex min-h-48 items-center justify-center overflow-hidden border-t-2 border-black bg-[#00BFAE] p-6 md:border-l-2 md:border-t-0">
                <div
                  aria-hidden="true"
                  className="absolute -left-10 -top-16 h-40 w-40 rounded-full border-[16px] border-black/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 right-7 h-14 w-14 rotate-12 border-2 border-black bg-[#F49BC1] shadow-[3px_3px_0_#111]"
                />
                <RetroButton href="#case-studies" variant="black">
                  Choose a build <ArrowDown className="h-4 w-4" />
                </RetroButton>
              </div>
            </div>
          </RetroWindow>
        </MotionReveal>

        <section
          id="case-studies"
          aria-label="Case studies"
          className="space-y-8 sm:space-y-10"
        >
          {caseStudies.map((study, index) => (
            <MotionReveal key={study.slug} variant="card" delay={0.06 * (index % 3)}>
              <RetroWindow
                titleId={study.idCode}
                badge={study.year}
                headerBg={study.accent}
                shadow="lg"
                bodyClassName="p-0"
              >
                <div className="grid md:grid-cols-2">
                  <ProjectVisual
                    study={study}
                    className={index % 2 === 1 ? "md:order-2" : ""}
                  />
                  <div
                    className={`flex min-w-0 flex-col justify-between p-5 text-black sm:p-7 ${
                      index % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-xs font-bold text-[#2347F5]">
                          {study.role}
                        </p>
                        <span className="rounded-full border-2 border-black bg-[#FFF2C7] px-3 py-1 font-mono text-[11px] font-bold">
                          {study.status}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                        {study.title}
                      </h2>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-black/75 sm:text-base">
                        {study.overview}
                      </p>
                    </div>
                    <RetroButton
                      href={`/work/${study.slug}`}
                      variant={study.accent}
                      className="mt-7 w-full"
                    >
                      Open build notes
                      <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                    </RetroButton>
                  </div>
                </div>
              </RetroWindow>
            </MotionReveal>
          ))}
        </section>
      </div>
    </main>
  );
}
