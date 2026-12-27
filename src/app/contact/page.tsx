import { ArrowUpRight, Calendar, Mail } from "lucide-react";
import { RetroButton } from "@/components/retro/RetroButton";
import { RetroWindow } from "@/components/retro/RetroWindow";
import { MotionReveal } from "@/components/retro/MotionReveal";
import { ServiceFeatureList } from "@/components/retro/ServiceFeatureList";
import { profile, serviceRates } from "@/data/portfolio";
import { VisitorName } from "@/components/retro/VisitorExperience";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#2347F5] pb-16 text-white">
      <div className="mx-auto max-w-6xl space-y-8 px-4 pt-8 sm:space-y-10 sm:px-8 sm:pt-12">
        <MotionReveal>
          <RetroWindow
            titleId="PORTFOLIO // CONTACT"
            badge="AVAILABLE"
            headerBg="lime"
            shadow="lg"
            bodyClassName="p-0"
          >
            <div className="grid md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5 p-6 text-black sm:p-8">
                <h1 className="font-display text-3xl leading-tight tracking-[-0.03em] sm:text-5xl">
                  Have a project in mind, <VisitorName />?
                </h1>
                <p className="max-w-2xl text-base font-medium leading-relaxed text-black/75">
                  Tell me what you’re working on, what’s tricky, or what you’d
                  like to make. I’m always glad to meet thoughtful people
                  building useful things.
                </p>
                <RetroButton
                  href={`mailto:${profile.email}`}
                  external
                  variant="vibrant"
                >
                  <Mail className="h-4 w-4 stroke-[2.2]" />
                  {profile.email}
                </RetroButton>
              </div>

              <div className="relative flex flex-col justify-center gap-5 overflow-hidden border-t-2 border-black bg-[#FFC400] p-6 text-black sm:p-8 md:border-l-2 md:border-t-0">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-14 h-44 w-44 rounded-full border-[18px] border-black/10"
                />
                <div className="relative flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-black bg-white shadow-[3px_3px_0_#111]">
                    <Calendar aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold">
                      Book a call
                    </h2>
                  </div>
                </div>
                <p className="relative text-sm font-medium leading-relaxed text-black/75">
                  Choose a time that works for you.
                </p>
                <RetroButton
                  href={profile.bookingUrl}
                  external
                  variant="black"
                >
                  Choose a time <ArrowUpRight className="h-4 w-4" />
                </RetroButton>
              </div>
            </div>
          </RetroWindow>
        </MotionReveal>

        <section
          aria-label="Services and rates"
          className="grid items-stretch gap-6 lg:grid-cols-2"
        >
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
                  <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                    {service.title}
                  </h2>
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
        </section>
      </div>
    </main>
  );
}
