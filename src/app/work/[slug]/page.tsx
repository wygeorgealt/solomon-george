import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/retro/MotionReveal";
import { RetroButton } from "@/components/retro/RetroButton";
import { PhoneFrame, PhoneTrioShowcase } from "@/components/retro/PhoneMockup";
import { caseStudies } from "@/data/portfolio";
import { VisitorName } from "@/components/retro/VisitorExperience";

const storyCopy = {
  setorial: {
    title: "Setorial — From educational vision to shipped product.",
    overviewTitle: "Turning an educational vision into a mobile learning experience.",
    overview: [
      "Setorial started with a problem its founder understood firsthand. As a STEM educationist, the founder recognised the difficulties students face when preparing for major examinations like JAMB, WAEC, and NECO, and envisioned a more engaging, structured way to approach exam preparation.",
      "The idea was to bring learning resources, guided lessons, practice questions, and progress tracking into a single mobile experience.",
      "I was brought onto the project to help turn that vision into a working product, translating the initial concept into a mobile application designed around how students learn, practise, and track their progress.",
    ],
    challengeTitle: "Turning an educational idea into a cohesive digital product.",
    challenge: [
      "The challenge wasn't simply putting learning materials into an app. It was translating an educational vision into a product that students could actually use consistently.",
      "Exam preparation involves several interconnected activities: navigating subjects, understanding individual topics, practising questions, and keeping track of learning progress.",
      "These experiences needed to work together seamlessly rather than feel like disconnected features.",
      "Beyond the learning experience itself, the product needed an identity and engagement system that could encourage students to keep making progress.",
    ],
    roleTitle: "From educational vision to shipped product.",
    role: [
      "I worked closely with the founder to translate the product vision into a working mobile application. My involvement spanned product implementation, mobile architecture, interface development, and bringing the core learning and engagement features together.",
    ],
    solutionTitle: "Building the product around the student's learning journey.",
    solutionIntro: [
      "I worked across product and mobile development, helping translate the founder's vision into a functional learning platform.",
      "The application was structured around a learning journey that takes students from discovering subjects to accessing lessons, practising questions, and reviewing their progress.",
      "I also implemented engagement features including:",
    ],
    solutionBullets: [
      {
        label: "Gamification",
        text: "Streaks, points, badges, and leaderboards to make learning more rewarding.",
      },
      {
        label: "Progress tracking",
        text: "Giving students visibility into their learning activity and achievements.",
      },
      {
        label: "Learning discovery",
        text: "Organising subjects and learning materials into an accessible experience.",
      },
      {
        label: "Product identity",
        text: "Bringing the Setorial lion into the experience to give the platform a recognisable personality.",
      },
    ],
    solutionOutro: [
      "The result was Setorial: a mobile learning application available on iOS and Android, bringing the original educational vision to life.",
    ],
    galleryTitle: "From choosing a subject to checking your progress.",
    galleryNote: "A few moments from the Setorial learning experience.",
  },
  skeeme: {
    title: "Skeeme — Turning study materials into active learning.",
    overviewTitle: "Turning study materials into active learning.",
    overview: [
      "Skeeme is a personal project built around a simple observation: studying doesn't always stall because students lack motivation. Sometimes, getting started is the hardest part.",
      "Notes pile up, documents go unread, and passive rereading can leave students unsure of what they've actually understood. I wanted to build something that could make the transition from having study materials to actively learning from them feel easier.",
      "Skeeme is an AI-powered study companion that helps students turn their materials into summaries, quizzes, and flashcards, while giving them a more engaging way to build consistent study habits.",
    ],
    challengeTitle: "Making studying easier to start and more active.",
    challenge: [
      "A lot of study tools focus on individual tasks: taking notes, generating questions, or reviewing flashcards. I wanted to bring these activities into one connected experience.",
      "The challenge was to create a workflow that didn't overwhelm students with features, but instead gave them a clear next step — whether that meant capturing an idea, testing their understanding, or revisiting something they'd already studied.",
      "It also needed to make consistency feel rewarding without turning studying into another source of pressure.",
    ],
    solutionTitle: "Capture. Spark. Daily Glow.",
    solutionIntro: ["I built Skeeme around three connected stages:"],
    solutionBullets: [
      {
        label: "Capture",
        text: "A clean, distraction-free workspace where students can write, paste, or upload study materials into Notes.",
      },
      {
        label: "Spark",
        text: "A single action that transforms a note into an AI-generated summary, quiz, or set of flashcards — helping students move from passive material to active practice.",
      },
      {
        label: "Daily Glow",
        text: "A daily learning rhythm built around studying a little each day, with gentle progress cues and reminders that reward consistency without pressure.",
      },
    ],
    solutionOutro: [],
    galleryTitle: "A study space that moves with you.",
    galleryNote: "Current mobile screens from the Skeeme build.",
  },
  makar: {
    title: "Makar — Bringing university campus life into one clear space.",
    overviewTitle: "Bringing university campus life into one clear space.",
    overview: [
      "Makar is a university campus platform designed to bring student activities, communities, events, and campus updates into one connected experience.",
      "I was brought onto the project by a team of university seniors to design its mobile-first Progressive Web App, with the broader goal of establishing a foundation that can eventually evolve into a dedicated mobile application.",
      "The idea is simple: give students one place to discover what's happening around campus, connect with communities, register for events, and stay up to date without having to navigate scattered group chats and disconnected platforms.",
    ],
    challengeTitle: "Making a fragmented campus experience feel connected.",
    challenge: [
      "Campus life often happens across multiple channels. Announcements live in group chats, societies manage their own communities, event registrations happen elsewhere, and important updates can easily get buried.",
      "Makar needed to bring these experiences together without making the interface feel crowded or difficult to navigate.",
      "There was also a technical consideration: the mobile experience needed to work as part of a larger product, not as an isolated frontend. Its interactions and data flows had to align with the backend team's implementation so both ends could work seamlessly together.",
    ],
    roleTitle: "Product design, frontend & cross-team collaboration.",
    role: [
      "Product design, UI systems, frontend development, backend integration consultation, and cross-team technical collaboration.",
    ],
    solutionTitle: "A mobile-first experience built around campus life.",
    solutionIntro: [
      "I designed Makar around a bold retro-green visual identity, using strong borders, offset shadows, and clear content surfaces to give the platform a distinctive personality while keeping everyday interactions straightforward.",
      "The experience is organized around four key areas:",
    ],
    solutionBullets: [
      {
        label: "Campus Feed",
        text: "A central stream for campus announcements, updates, and event posts, with important information such as venues, dates, and available seats easy to scan.",
      },
      {
        label: "Events & QR Ticketing",
        text: "A dedicated event discovery and registration experience, including accessible QR entry passes and ticket codes.",
      },
      {
        label: "Communities",
        text: "Dedicated spaces for societies, guilds, and departments, bringing posts, members, events, and discussions together.",
      },
      {
        label: "Messages & Notifications",
        text: "Communication and activity updates that help students stay connected to what's happening across the platform.",
      },
    ],
    solutionOutro: [
      "A floating bottom navigation keeps the core sections within easy reach, making the experience feel natural on mobile devices.",
    ],
    beyondTitle: "Connecting product design with backend implementation.",
    beyondParagraphs: [
      "My involvement extends beyond the visual and frontend layers.",
      "Alongside designing and developing the mobile PWA, I consult with the backend team on API integration, data flow, and interaction requirements. The goal is to keep both ends aligned, ensuring that the experience designed on the frontend translates cleanly into the backend's underlying logic.",
      "This collaboration also helps establish a more maintainable foundation for the project's eventual transition into a dedicated mobile application.",
    ],
    galleryTitle: "Inside the Makar campus experience.",
    galleryNote: "Screens covering communities, replies, messages, notifications, and settings.",
  },
} as const;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index < 0) notFound();

  const study = caseStudies[index];
  const story = storyCopy[study.slug as keyof typeof storyCopy];
  const nextStudy = caseStudies[(index + 1) % caseStudies.length];
  const heroImages = (study.framedScreenshots?.length
    ? study.framedScreenshots
    : study.screenshots
  )?.slice(0, 3) ?? [];
  const galleryImages = study.screenshots?.slice(3) ?? [];

  return (
    <main className="bg-[#2347F5] text-white">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        <MotionReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <RetroButton href="/work" variant="white"><ArrowLeft className="h-4 w-4" /> Back to work</RetroButton>
            <span className="rounded-full border-2 border-black bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide text-black">CASE FILE // {study.year}</span>
          </div>

          <section className="grid gap-8 pb-10 lg:grid-cols-[1fr_220px] lg:items-end lg:pb-14">
            <div>
              <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#FFC400]">{study.role}</p>
              <h1 className="max-w-4xl font-serif text-4xl leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">{story?.title ?? `${study.title} — A project in the build log.`}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{study.tagline}</p>
            </div>
            <div className="rotate-2 border-[3px] border-black bg-[#FFC400] p-5 text-black shadow-[6px_6px_0_#111]">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div><p className="font-mono text-[11px] uppercase opacity-70">Project</p><p className="mt-1 font-display text-lg font-bold">{study.title}</p></div>
                <div><p className="font-mono text-[11px] uppercase opacity-70">Year</p><p className="mt-1 font-display text-lg font-bold">{study.year}</p></div>
              </div>
              <p className="mt-4 border-t border-black/20 pt-3 text-center font-mono text-[11px] font-bold uppercase">{study.status}</p>
            </div>
          </section>
        </MotionReveal>

        {heroImages.length > 0 && (
          <MotionReveal delay={0.04}>
            <section className="relative overflow-hidden rounded-[2rem] border-[3px] border-black bg-white px-4 py-7 sm:px-8 sm:py-10" aria-label={`${study.title} app preview`}>
              <PhoneTrioShowcase
                title={study.title}
                screenshots={heroImages}
                priorityFirst
                preFramed={Boolean(study.framedScreenshots?.length)}
              />
            </section>
          </MotionReveal>
        )}

        <MotionReveal delay={0.06}>
          <section className="mt-8 grid gap-x-8 gap-y-5 rounded-3xl border-[3px] border-black bg-white p-5 text-black retro-shadow-md sm:grid-cols-[170px_1fr] sm:p-8">
            <div className="font-display text-xl font-bold">Available on</div>
            <div className="flex flex-wrap gap-3">
              {study.storeLinks?.map((store) => <a key={store.label} href={store.url} target="_blank" rel="noreferrer" className="retro-press inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#FFC400] px-5 py-3 font-semibold"><span className="text-lg">↗</span>{store.label}</a>)}
              {study.slug === "skeeme" && <span className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#F49BC1] px-5 py-3 font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-[#2347F5]" />In progress</span>}
            </div>
          </section>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <StorySection
            label="01. Overview"
            title={story?.overviewTitle ?? "A project taking shape."}
            paragraphs={story?.overview ?? [study.overview]}
          />
        </MotionReveal>

        {story && "challengeTitle" in story ? (
          <>
            <MotionReveal delay={0.1}>
              <StorySection
                label="02. Challenge"
                title={story.challengeTitle}
                paragraphs={story.challenge}
              />
            </MotionReveal>

            {"roleTitle" in story ? (
              <MotionReveal delay={0.11}>
                <StorySection
                  label="03. My role"
                  title={story.roleTitle}
                  paragraphs={story.role}
                />
              </MotionReveal>
            ) : null}

            <MotionReveal delay={0.12}>
              <StorySection
                label={"roleTitle" in story ? "04. Solution" : "03. Solution"}
                title={story.solutionTitle}
                paragraphs={story.solutionIntro}
                bullets={story.solutionBullets}
                outro={story.solutionOutro}
              />
            </MotionReveal>

            {"beyondTitle" in story ? (
              <MotionReveal delay={0.125}>
                <StorySection
                  label="05. Beyond the interface"
                  title={story.beyondTitle}
                  paragraphs={story.beyondParagraphs}
                />
              </MotionReveal>
            ) : null}
          </>
        ) : (
          <MotionReveal delay={0.1}>
            <StorySection
              label="My role"
              title="Working through the details."
              paragraphs={[study.challenge, ...study.solution]}
            />
          </MotionReveal>
        )}

        {galleryImages.length > 0 && (
          <MotionReveal delay={0.13}>
            <section className="py-8 sm:py-12">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
                <div><p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FFC400]">Inside the product</p><h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight sm:text-5xl">{story?.galleryTitle ?? "A few screens from the build."}</h2></div>
                <p className="max-w-sm text-sm leading-relaxed text-white/80">{story?.galleryNote}</p>
              </div>
              <div className="rounded-[2rem] border-[3px] border-black bg-white p-5 sm:p-8 lg:p-10 retro-shadow-md">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-7 lg:gap-8">
                  {galleryImages.map((src, imageIndex) => (
                    <MotionReveal key={src} variant="card" delay={0.06 * (imageIndex % 3)}>
                      <PhoneFrame
                        src={src}
                        alt={`${study.title} app screen ${imageIndex + 1}`}
                        sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 22vw"
                        className="mx-auto w-full max-w-[240px]"
                      />
                    </MotionReveal>
                  ))}
                </div>
              </div>
            </section>
          </MotionReveal>
        )}

        <MotionReveal delay={0.14}>
          <section className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-3xl border-[3px] border-black bg-white p-5 text-black retro-shadow-md sm:p-8">
            <div><p className="font-mono text-xs text-black/60">More from the build log, <VisitorName /></p><p className="mt-1 font-serif text-3xl">See another project</p></div>
            <Link href={`/work/${nextStudy.slug}`} className="retro-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#FFC400] px-6 py-3 font-bold">{nextStudy.title}<ArrowRight className="h-4 w-4" /></Link>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}

function StorySection({
  label,
  title,
  paragraphs,
  bullets,
  outro,
}: {
  label: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly { label: string; text: string }[];
  outro?: readonly string[];
}) {
  return (
    <section className="mt-8 grid gap-x-8 gap-y-4 rounded-3xl border-[3px] border-black bg-white p-5 text-black retro-shadow-md sm:grid-cols-[170px_1fr] sm:p-8">
      <div className="font-display text-lg font-bold uppercase tracking-wide text-[#2347F5]">{label}</div>
      <div>
        <h2 className="max-w-4xl font-serif text-3xl leading-tight tracking-[-0.025em] sm:text-5xl">{title}</h2>
        <div className="mt-5 max-w-4xl space-y-4 text-base leading-[1.85] text-black/70 sm:mt-7 sm:text-lg">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {bullets?.length ? (
            <ul className="space-y-3 pt-1">
              {bullets.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#2347F5]" />
                  <span>
                    <strong className="font-bold text-black">{item.label}:</strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          {outro?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
