import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";

const PEEPS = [
  "381d6479-f5b5-49ca-82f3-474c87c62996",
  "9df39fca-20db-4273-bf7e-488d04a13321",
  "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5",
  "3ccafa92-f479-4885-a6fb-0af92993b7f6",
  "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0",
  "3f775475-8920-4f55-b7c1-16bf192a0b1f",
  "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca",
  "4bd0452d-b321-4488-b57a-0c52dc73ceb1",
  "5d3553c5-a46f-4238-bcb5-02ff60b0f907",
  "6669baf9-e6d8-476b-abd4-e3d52517aee8",
  "2a2fffcb-9e4e-4610-a2ec-c2c334e29001",
  "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8",
  "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1",
  "d9738cd5-9685-47c4-9eab-e004c4d83776",
  "706557e0-8408-4b07-bcab-2968cf4c493e",
].map((id) => `https://floo.design/api/a/${id}.svg`);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface Person {
  wrapper: HTMLDivElement;
  element: HTMLDivElement;
  image: HTMLImageElement;
  t?: number;
  dir?: number;
  speed?: number;
  x?: number;
  depth?: number;
}

export interface ModernHeroProps {
  title?: string;
  highlightedText?: string;
  subtitle?: string;
  typewriterItems?: string[];
  ctaPrimaryText?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  composerPrefix?: string;
  composerButtonText?: string;
}

const DEFAULT_OPTIONS = [
  "product feedback survey",
  "developer experience study",
  "market validation poll",
  "customer satisfaction NPS",
  "academic research thesis",
  "usability & UX benchmark",
  "social science experiment",
  "early-stage founder study",
  "employee engagement pulse",
  "consumer behavioral research",
];

export const Component: React.FC<ModernHeroProps> = ({
  title = "Research with participants who",
  highlightedText = "actually care.",
  subtitle = "Stop paying for junk data from disengaged survey farms. SurvEase connects you with real peers, academics, and makers on a verified reciprocal exchange network.",
  typewriterItems = DEFAULT_OPTIONS,
  ctaPrimaryText = "Launch your study",
  ctaPrimaryLink = "/create",
  ctaSecondaryText = "Explore public feed",
  ctaSecondaryLink = "/surveys",
  composerPrefix = "Let’s create a",
  composerButtonText = "Launch",
}) => {
  const crowdRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [typedText, setTypedText] = useState(typewriterItems[0] || "product survey");
  const itemsRef = useRef(typewriterItems.length > 0 ? typewriterItems : DEFAULT_OPTIONS);
  const navigate = useNavigate();

  // Keep itemsRef synchronized without causing effect re-triggers
  useEffect(() => {
    if (typewriterItems && typewriterItems.length > 0) {
      itemsRef.current = typewriterItems;
    }
  }, [typewriterItems]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const updateMotion = () => setReducedMotion(media.matches);
    media.addEventListener("change", updateMotion);

    return () => media.removeEventListener("change", updateMotion);
  }, []);

  // 1. Independent Typewriter Hook: Slow, Graceful, and Long Pauses
  useEffect(() => {
    if (reducedMotion) return;

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const items = itemsRef.current;
      const currentWord = items[wordIdx % items.length];

      if (!isDeleting) {
        // Typing forward
        charIdx++;
        setTypedText(currentWord.slice(0, charIdx));

        if (charIdx >= currentWord.length) {
          // Finished typing the complete word: Pause gracefully for 2.4 seconds so the user can comfortably read it!
          isDeleting = true;
          timeoutId = setTimeout(tick, 2400);
          return;
        }

            // Natural typing speed (80-100ms per char)
            timeoutId = setTimeout(tick, 85);
          } else {
            // Deleting backward
            charIdx--;
          setTypedText(currentWord.slice(0, Math.max(0, charIdx)));

            if (charIdx <= 0) {
              // Finished deleting: Pause briefly (400ms), advance to next word, then start typing again
              isDeleting = false;
              wordIdx = (wordIdx + 1) % items.length;
              timeoutId = setTimeout(tick, 400);
              return;
            }

// Natural deletion speed (35ms per char)
timeoutId = setTimeout(tick, 35);
      }
    };

// Initial brief delay before typing cycle begins
timeoutId = setTimeout(tick, 800);

return () => clearTimeout(timeoutId);
  }, [reducedMotion]);

// 2. Independent Animated Crowd Hook: Never interrupted or reset by typing
useEffect(() => {
  const crowd = crowdRef.current;
  if (!crowd) return;

  const people: Person[] = [];
  let mx = 0;
  let tx = 0;
  let last = performance.now();
  let frame: number;

  const place = (person: Person, anywhere = false) => {
    person.t = 31 + Math.random() * 54;
    const width = 146 + (person.t - 31.8) * 2.62;

    person.dir = Math.random() < 0.5 ? 1 : -1;
    person.speed = 108 / (9 + Math.random() * 27);
    person.x = anywhere
      ? -5 + Math.random() * 110
      : person.dir > 0
        ? -5
        : 104;

    person.depth = (person.t - 31) / 54;

    person.wrapper.style.cssText = `
        top:${person.t.toFixed(2)}%;
        width:${width.toFixed(1)}px;
        height:${(width * 1.35).toFixed(1)}px;
        z-index:${Math.floor(person.t)};
      `;

    person.image.src =
      PEEPS[Math.floor(Math.random() * PEEPS.length)];

    person.image.style.filter = `blur(${Math.max(
      0.04,
      (78 - person.t) * 0.05
    ).toFixed(2)}px)`;

    person.image.style.transform = `scaleX(${person.dir})`;
  };

  for (let i = 0; i < 48; i++) {
    const wrapper = document.createElement("div");
    wrapper.className = "absolute left-0 will-change-transform";

    const element = document.createElement("div");
    element.className =
      "h-full w-full will-change-transform [backface-visibility:hidden]";

    const img = document.createElement("img");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.className = "block h-full w-full";

    element.appendChild(img);
    wrapper.appendChild(element);
    crowd.appendChild(wrapper);

    const person: Person = { wrapper, element, image: img };
    place(person, true);
    people.push(person);
  }

  const handlePointerMove = (event: PointerEvent) => {
    tx = event.clientX / window.innerWidth - 0.5;
  };

  window.addEventListener("pointermove", handlePointerMove);

  const animate = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    mx += (tx - mx) * 0.06;

    people.forEach((person) => {
      if (!reducedMotion) {
        if (person.x !== undefined && person.dir !== undefined && person.speed !== undefined) {
          person.x += person.dir * person.speed * dt;

          if (person.x > 104 || person.x < -6) {
            place(person);
          }
        }
      }

      if (person.x !== undefined) {
        person.element.style.transform =
          `translate3d(calc(-50% + ${person.x.toFixed(2)}vw), -50%, 0)`;
      }

      if (person.depth !== undefined) {
        person.wrapper.style.transform =
          `translate3d(${(-mx * person.depth * 3).toFixed(2)}vw, 0, 0)`;
      }
    });

    if (!reducedMotion) {
      frame = requestAnimationFrame(animate);
    }
  };

  if (!reducedMotion) {
    frame = requestAnimationFrame(animate);
  }

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", handlePointerMove);
    crowd.innerHTML = "";
  };
  }, [reducedMotion]);

const handleStartComposer = (e: React.FormEvent) => {
  e.preventDefault();
  navigate(`/create?topic=${encodeURIComponent(typedText)}`);
};

return (
  <div className="relative isolate min-h-[88vh] w-full overflow-hidden bg-white dark:bg-[#09090b] font-sans text-zinc-900 dark:text-[#ededef] antialiased flex flex-col justify-between border-b border-zinc-200 dark:border-zinc-800 transition-colors">

    {/* Background ambient pattern & glowing orb */}
    <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
    <div className="pointer-events-none absolute left-1/2 top-[-240px] -ml-[450px] h-[700px] w-[900px] animate-orb-spin rounded-full bg-[conic-gradient(from_0deg,#bbf7d0,#4ade80,#16a34a,#22c55e,#bbf7d0)] dark:bg-[conic-gradient(from_0deg,#22c55e,#16a34a,#10b981,#34d399,#22c55e)] opacity-[0.15] dark:opacity-[0.24] blur-[140px]" />

    {/* Hero Content */}
    <main className="relative z-[5] px-5 pb-20 pt-16 text-center max-w-5xl mx-auto flex-1 flex flex-col justify-center">

      <h1 className="animate-rise text-[clamp(42px,6vw,76px)] font-bold leading-[1.02] tracking-[-2.5px] text-zinc-900 dark:text-white">
        {title}
        <br />

        <span className="relative inline-block mt-1">
          {highlightedText}

          <svg
            viewBox="0 0 520 22"
            preserveAspectRatio="none"
            className="absolute -bottom-[14px] left-[-1%] h-[22px] w-[102%] overflow-visible"
          >
            <defs>
              <linearGradient id="underline-gradient" x1="0" x2="1">
                <stop stopColor="#16a34a" />
                <stop offset=".55" stopColor="#22c55e" />
                <stop offset="1" stopColor="#15803d" />
              </linearGradient>
            </defs>
            <path
              pathLength="1"
              d="M6 14C120 4 300 3 514 12"
              className="animate-underline-draw fill-none stroke-[5] [stroke:url(#underline-gradient)] [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1]"
            />
          </svg>
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-[700px] animate-rise text-[18px] sm:text-[20px] leading-[1.55] text-zinc-600 dark:text-zinc-400 font-normal">
        {subtitle}
      </p>

      {/* CTA buttons */}
      <div className="mt-8 flex animate-rise flex-col justify-center gap-3 sm:flex-row sm:gap-4">

        <Link
          to={ctaPrimaryLink}
          className="group relative inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-b from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 px-8 text-[16px] sm:text-[17px] font-bold text-white shadow-md hover:shadow-lg transition-all"
        >
          <span className="absolute inset-y-0 -left-[60%] w-[40%] skew-x-[-20deg] animate-button-sweep bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <span className="relative">{ctaPrimaryText}</span>
          <span className="relative transition-transform group-hover:translate-x-[3px]">
            <ArrowIcon />
          </span>
        </Link>

        <Link
          to={ctaSecondaryLink}
          className="inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-7 text-[16px] sm:text-[17px] font-semibold text-zinc-800 dark:text-zinc-200 transition hover:bg-zinc-50 dark:hover:bg-zinc-800 shadow-sm"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-amber-500">
            <path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {ctaSecondaryText}
        </Link>
      </div>

      {/* Dynamic Interactive Composer with Natural Typing */}
      <div className="relative mx-auto mt-9 w-full max-w-[620px] animate-rise">
        <div className="absolute -inset-x-[120px] -inset-y-[30px] -z-10 bg-[radial-gradient(closest-side,rgba(0,0,0,0.06),transparent)] dark:bg-[radial-gradient(closest-side,rgba(0,0,0,.85),transparent)]" />

        <h2 className="font-[Caveat,cursive] text-[32px] sm:text-[36px] font-bold leading-tight text-emerald-700 dark:text-emerald-400">
          Fill 3 peer studies. Receive verified responses for yours.
        </h2>

        <p className="mb-3.5 mt-1 text-[14px] text-zinc-500 dark:text-zinc-400">
          Speed-monitored completion timers and cryptographic IP hashing ensure zero junk responses.
        </p>

        <form
          onSubmit={handleStartComposer}
          className="relative rounded-2xl bg-white dark:bg-[#121215] p-2.5 pl-[18px] text-left shadow-lg dark:shadow-[0_30px_60px_-20px_rgba(0,0,0,.95)] border border-zinc-200 dark:border-zinc-800"
        >
          <div className="pointer-events-none absolute -inset-px rounded-[17px] border-gradient-animated" />

          <div className="flex items-center gap-2.5">
              <div className="min-w-0 flex-1 text-[16px] text-zinc-500 dark:text-zinc-400 font-mono">
                {composerPrefix}{" "}
                  <b className="font-semibold text-zinc-900 dark:text-white font-sans">
                    {typedText}
                  </b>
                  <i className="ml-0.5 inline-block h-[18px] w-0.5 animate-caret-blink bg-emerald-600 dark:bg-emerald-400 align-[-2px]" />
              </div>

              <button
                type="submit"
                className="inline-flex h-[40px] shrink-0 items-center gap-2 rounded-[10px] bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 px-5 text-[14px] font-semibold transition shadow-sm"
              >
                {composerButtonText} <ArrowIcon />
              </button>
            </div>
        </form>
      </div>
    </main>

    {/* Animated walking characters */}
    <div
      ref={crowdRef}
      className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] h-[32vh] min-h-[220px] overflow-hidden"
      aria-hidden="true"
    />

    {/* Grounding fade overlay for seamless transition into next section */}
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-white dark:from-[#09090b] to-transparent z-[4]" />
  </div>
);
};

export default Component;
