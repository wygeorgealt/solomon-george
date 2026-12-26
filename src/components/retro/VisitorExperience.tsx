"use client";

import {
  createContext,
  useContext,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gamepad2 } from "lucide-react";

const VisitorNameContext = createContext<string | null>(null);

export function useVisitorName() {
  const name = useContext(VisitorNameContext);
  if (name === null) {
    throw new Error("useVisitorName must be used inside VisitorExperience.");
  }
  return name;
}

export function VisitorName() {
  return <>{useVisitorName()}</>;
}

export function VisitorExperience({ children }: { children: ReactNode }) {
  const [visitorName, setVisitorName] = useState("");
  const [draftName, setDraftName] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = draftName
      .trim()
      .replace(/\s+/g, " ")
      .split(" ")
      .map((part) => part.charAt(0).toLocaleUpperCase() + part.slice(1))
      .join(" ");

    if (!name) {
      setError("Add a player name before you jump in.");
      return;
    }

    setVisitorName(name);
    setHasStarted(true);
  };

  return (
    <VisitorNameContext.Provider value={visitorName}>
      <div
        aria-hidden={!hasStarted}
        inert={!hasStarted}
        className="flex flex-1 flex-col"
      >
        {children}
      </div>

      <AnimatePresence initial={false}>
        {!hasStarted ? (
          <motion.div
            key="visitor-entry"
            role="dialog"
            aria-modal="true"
            aria-labelledby="visitor-entry-title"
            initial={false}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-y-auto bg-[#2347F5] px-5 py-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border-[24px] border-[#00BFAE]" />
              <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#FF5537]" />
              <div className="absolute right-[12%] top-[12%] h-16 w-16 rotate-12 border-2 border-black bg-[#F49BC1] shadow-[4px_4px_0_#111]" />
            </div>

            <div className="relative w-full max-w-lg border-2 border-black bg-white p-7 retro-shadow-lg sm:p-10">
              <h1
                id="visitor-entry-title"
                className="text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl"
              >
                Ready to explore?
              </h1>
              <p className="mt-3 text-base text-black/75">
                Choose a player name, then jump into the builds, experiments,
                and notes.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-7 flex flex-col items-center gap-6"
              >
                <div className="w-full space-y-2">
                  <label
                    htmlFor="visitor-name"
                    className="font-mono text-xs font-bold"
                  >
                    Player name
                  </label>
                  <input
                    id="visitor-name"
                    name="visitor-name"
                    type="text"
                    autoComplete="name"
                    maxLength={40}
                    required
                    autoFocus
                    value={draftName}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                      error ? "visitor-name-error" : undefined
                    }
                    onChange={(event) => {
                      setDraftName(event.target.value);
                      setError(null);
                    }}
                    placeholder="e.g. Solomon"
                    className="w-full rounded-xl border-2 border-black bg-white px-4 py-3 text-base font-medium outline-none transition-shadow focus-visible:ring-4 focus-visible:ring-[#2347F5]/25"
                  />
                  {error ? (
                    <p
                      id="visitor-name-error"
                      role="alert"
                      className="text-sm font-bold text-[#D92D20]"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="retro-press relative flex h-32 w-32 flex-col items-center justify-center rounded-full border-[4px] border-black bg-[#FFC400] text-black shadow-[0_7px_0_#111] transition-[transform,box-shadow] duration-100 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2347F5]"
                >
                  <span className="pointer-events-none absolute inset-2 rounded-full border-2 border-black/25" />
                  <span className="relative flex flex-col items-center gap-1">
                    <Gamepad2 className="h-7 w-7 stroke-[2.4]" />
                    <span className="text-lg font-black">Let&apos;s go</span>
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </VisitorNameContext.Provider>
  );
}
