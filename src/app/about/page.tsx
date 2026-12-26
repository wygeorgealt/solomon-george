import Image from "next/image";
import { MotionReveal } from "@/components/retro/MotionReveal";
import { PortraitVideo } from "@/components/retro/PortraitVideo";
import { ScribbleUnderline } from "@/components/retro/Scribbles";
import { publicAssetPath } from "@/lib/publicAssetPath";

function PortraitCollage({
  className,
}: {
  className: string;
}) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-8 rotate-2 border-2 border-black bg-[#F49BC1] shadow-[5px_5px_0_#111]"
      />
      <figure className="absolute left-[5%] top-[4%] z-10 w-[57%] -rotate-3 border-2 border-black bg-white p-2 shadow-[4px_4px_0_#111]">
        <div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-black">
          <PortraitVideo />
        </div>
      </figure>
      <figure className="absolute bottom-[4%] right-[5%] z-20 w-[43%] rotate-3 border-2 border-black bg-white p-2 shadow-[4px_4px_0_#111]">
        <div className="relative aspect-[3/4] overflow-hidden border border-black/10 bg-[#f4f4f4]">
          <PortraitVideo
            src="/about/george-portrait-3.mp4"
            poster="/about/george-portrait.jpg"
            label="A short, muted video of George in a suit and tie."
          />
        </div>
      </figure>
    </div>
  );
}

function PersonalPhoto({ className }: { className: string }) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-8 -rotate-3 border-2 border-black bg-[#00BFAE] shadow-[5px_5px_0_#111]"
      />
      <figure className="absolute left-[12%] top-[3%] w-[76%] rotate-3 border-2 border-black bg-white p-2.5 shadow-[4px_4px_0_#111] sm:p-3">
        <div className="relative aspect-[3/4] overflow-hidden border border-black/10 bg-[#f4f4f4]">
          <Image
            src={publicAssetPath("/about/george-portrait-sunglasses.jpg")}
            alt="George wearing sunglasses and a suit."
            fill
            sizes="(max-width: 640px) 55vw, 260px"
            className="object-cover object-center"
          />
        </div>
      </figure>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="about-paper w-full overflow-hidden border-y-2 border-black">
      <div className="mx-auto max-w-6xl space-y-16 px-5 py-10 sm:px-8 sm:py-16 lg:space-y-24">
        <MotionReveal>
          <section className="grid items-start gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-x-12 lg:gap-y-5">
            <div className="lg:col-start-1 lg:row-start-1">
              <h1 className="font-serif text-5xl font-bold leading-none tracking-[-0.04em] text-[#30141d] sm:text-7xl">
                A little about me.
              </h1>
              <div className="mt-3 w-40">
                <ScribbleUnderline color="#FF8A24" className="h-3" />
              </div>
            </div>
            <PortraitCollage
              className="h-[330px] max-w-[360px] sm:h-[390px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[390px] lg:max-w-[390px]"
            />
            <div className="max-w-2xl space-y-5 text-lg leading-[1.8] text-[#3d3432] sm:text-xl lg:col-start-1 lg:row-start-2">
              <p>
                I&apos;m George, a Mechatronics Engineering student at the Air
                Force Institute of Technology (AFIT), Nigeria. I&apos;ve
                always been someone whose interests stretch beyond a single
                discipline. While my academic journey is rooted in
                engineering, I&apos;ve developed a particular interest in
                software, technology, design, and the endless possibilities
                that come with building things.
              </p>
              <p>
                My journey into programming grew from a curiosity about how
                things work and a desire to create things of my own. What
                started as an interest in technology gradually became
                something much bigger. I found myself exploring web
                development, mobile applications, backend systems, and
                artificial intelligence.
              </p>
              <p>
                Today, I spend much of my time learning, experimenting, and
                working on ideas that I hope can become meaningful products.
                One of those ideas is <strong>Skeeme</strong>, an AI-powered
                learning platform I&apos;m building to help students
                understand concepts rather than simply memorize answers.
                I&apos;ve also explored open-source development and enjoy
                creating tools and projects that other developers can learn
                from and build upon.
              </p>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <section
            aria-labelledby="engineering-heading"
            className="grid gap-6 border-t-2 border-[#2347F5]/20 pt-8 sm:grid-cols-[0.7fr_1.3fr] sm:gap-10 sm:pt-12"
          >
            <div>
              <h2
                id="engineering-heading"
                className="max-w-sm font-serif text-3xl font-bold leading-tight tracking-[-0.03em] text-[#30141d] sm:text-4xl"
              >
                Engineering, Curiosity &amp; Everything In Between.
              </h2>
              <div className="mt-2 w-40">
                <ScribbleUnderline color="#FF8A24" className="h-3" />
              </div>
            </div>
            <div className="max-w-3xl space-y-5 text-lg leading-[1.8] text-[#3d3432]">
              <p>
                Studying Mechatronics Engineering has given me an appreciation
                for the relationship between hardware, software, mathematics,
                and the physical world. It&apos;s a discipline that constantly
                reminds me that there&apos;s usually more than one way to
                approach a problem.
              </p>
              <p>
                I enjoy learning things outside my immediate field, connecting
                seemingly unrelated ideas, and figuring out how they can work
                together. I&apos;m particularly interested in artificial
                intelligence, human-computer interaction, and the ways
                technology can make everyday experiences better.
              </p>
              <p>
                Beyond academics and technology, I&apos;m naturally curious
                about people, relationships, human behaviour, and what makes us
                who we are. I enjoy meaningful conversations, exploring new
                ideas, and understanding perspectives different from my own.
              </p>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <section
            aria-labelledby="beyond-screen-heading"
            className="grid items-center gap-8 border-t-2 border-[#2347F5]/20 pt-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12 lg:pt-12"
          >
            <PersonalPhoto
              className="h-[330px] max-w-[390px] sm:h-[360px]"
            />
            <div>
              <h2
                id="beyond-screen-heading"
                className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#30141d] sm:text-5xl"
              >
                Beyond the Screen.
              </h2>
              <div className="mt-2 w-44">
                <ScribbleUnderline color="#FF8A24" className="h-3" />
              </div>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-[1.8] text-[#3d3432] sm:text-lg">
                <p>
                  There&apos;s more to me than a terminal window and a
                  development environment.
                </p>
                <p>
                  Music is a big part of my everyday life. Hip-hop is my
                  favourite genre, although my playlists tend to wander across
                  different sounds. Drake and Asake are two artists you&apos;ll
                  probably find me listening to quite often. I enjoy
                  discovering different sounds and exploring music across
                  genres.
                </p>
                <p>
                  I&apos;m not particularly big on movies, but Marvel is an
                  exception. I&apos;ve always had a soft spot for the Marvel
                  universe, and I&apos;ll almost always make time for a good
                  Marvel release.
                </p>
                <p>
                  Growing up, I wanted to become a professional footballer.
                  That was the dream for a while, and although life took me in a
                  different direction, my interest in football never really
                  disappeared.
                </p>
                <p>
                  I&apos;ve also had the opportunity to travel around Nigeria,
                  largely because of my journeys to and from school. So far,
                  I&apos;ve been through places like Abuja, Kaduna, Bayelsa,
                  Kogi, and Enugu. Every journey gives me a little more
                  exposure to different places and experiences. Lagos is still
                  on my list, though, and I&apos;m hoping to make that trip
                  soon.
                </p>
                <p>
                  Another thing I enjoy is writing. I particularly love
                  putting feelings into words, whether through little notes,
                  thoughtful messages, or longer pieces for someone special to
                  me. I find something beautiful about expressing things I
                  might not always know how to say out loud and having
                  something tangible to look back on.
                </p>
              </div>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal delay={0.15}>
          <section
            aria-labelledby="still-figuring-heading"
            className="border-t-2 border-[#2347F5]/20 pt-8 sm:pt-12"
          >
            <h2
              id="still-figuring-heading"
              className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#30141d] sm:text-5xl"
            >
              Still Figuring It Out.
            </h2>
            <div className="mt-2 w-44">
              <ScribbleUnderline color="#FF8A24" className="h-3" />
            </div>
            <div className="mt-5 max-w-3xl space-y-5 text-lg leading-[1.8] text-[#3d3432]">
              <p>
                I&apos;m someone who thinks a lot about the future, the things I
                want to create, the places I want to see, and the person I want
                to become. I don&apos;t have everything figured out, and I
                don&apos;t think I need to.
              </p>
              <p>
                I&apos;m simply interested in growing, experiencing life,
                meeting people, chasing ideas, and seeing where my curiosity
                takes me.
              </p>
              <p>
                For now, I&apos;m a student, a developer, an enthusiast of many
                things, and an enthusiastic builder — figuring things out one
                project, one lesson, one journey, and one experience at a time.
              </p>
              <p>
                There&apos;s a lot more to me than what I do professionally,
                and I&apos;m still discovering some of it myself.
              </p>
            </div>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}
