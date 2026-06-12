"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import TextPressure from "@/components/TextPressure";

const img = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

type Slide = {
  id: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
};

/* Five fashion/editorial frames — each headed by a short, oversized word
   rendered with the interactive TextPressure type. */
const slides: Slide[] = [
  {
    id: "photo-1490481651871-ab68de25d43d",
    eyebrow: "Campaign — Spring / Summer 25",
    heading: "Allure",
    subtitle:
      "Campaign imagery for houses that treat a garment as a character and the studio as a stage.",
  },
  {
    id: "photo-1487412720507-e7ab37603c6f",
    eyebrow: "Editorial — Vogue Italia",
    heading: "Drama",
    subtitle:
      "Twelve-page stories built from mood and restraint, where one decisive frame says more than the set.",
  },
  {
    id: "photo-1485462537746-965f33f7f6a7",
    eyebrow: "Portrait — Studio Sessions",
    heading: "Faces",
    subtitle:
      "Close, deliberate portraiture — skin, shadow, and the small gestures that hold a whole personality.",
  },
  {
    id: "photo-1521577352947-9bb58764b69a",
    eyebrow: "Runway — Paris Fashion Week",
    heading: "Parade",
    subtitle:
      "Backstage and front row — the rush of a collection distilled into stillness and line.",
  },
  {
    id: "photo-1496747611176-843222e1e57c",
    eyebrow: "Lookbook — Atelier",
    heading: "Season",
    subtitle:
      "Season lookbooks shot in natural light, with a palette pared back to its quietest essentials.",
  },
];

const count = slides.length;
// Clone the last frame at the front and the first at the end for a seamless loop.
const extended = [slides[count - 1], ...slides, slides[0]];

export default function HeroCarousel() {
  const [pos, setPos] = useState(1); // index into `extended`; 1 = first real slide
  const [animate, setAnimate] = useState(true);
  const realIndex = (pos - 1 + count) % count;

  const next = () => {
    setAnimate(true);
    setPos((p) => p + 1);
  };
  const prev = () => {
    setAnimate(true);
    setPos((p) => p - 1);
  };

  // Gentle autoplay; resets whenever the position changes.
  useEffect(() => {
    const t = setTimeout(() => {
      setAnimate(true);
      setPos((p) => p + 1);
    }, 6500);
    return () => clearTimeout(t);
  }, [pos]);

  // When we land on a cloned edge, snap (without animation) back to the real one.
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName !== "transform") return;
    if (pos === count + 1) {
      setAnimate(false);
      setPos(1);
    } else if (pos === 0) {
      setAnimate(false);
      setPos(count);
    }
  };

  // Re-enable animation on the frame after a silent snap.
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [animate]);

  return (
    <section className="relative min-h-svh overflow-hidden">
      {/* Sliding track — background + content move together, right to left */}
      <div
        className="flex"
        style={{
          transform: `translateX(-${pos * 100}%)`,
          transition: animate
            ? "transform 850ms cubic-bezier(0.76, 0, 0.24, 1)"
            : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extended.map((s, i) => (
          <div key={i} className="relative min-h-svh w-full shrink-0">
            <Image
              src={img(s.id)}
              alt=""
              fill
              priority={i === 1}
              sizes="100vw"
              className="object-cover object-[50%_28%]"
            />
            <div className="absolute inset-0 bg-linear-to-b from-background/55 via-background/15 to-background" />

            <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-end px-6 pb-32 pt-32">
              <div className="max-w-4xl">
                <p className="mb-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  {s.eyebrow}
                </p>
                <div className="relative my-2 w-full max-w-2xl lg:max-w-3xl">
                  <TextPressure
                    text={s.heading}
                    textColor="#f5efe4"
                    minFontSize={40}
                  />
                </div>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {s.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edge controls — vertically centered, on both edges. No button chrome. */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="group absolute left-4 top-1/2 z-20 flex -translate-y-1/2 items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] transition-colors hover:text-white sm:left-8"
      >
        <span className="h-px w-8 bg-current opacity-60 transition-all duration-300 group-hover:w-14 group-hover:opacity-100" />
        Prev
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="group absolute right-4 top-1/2 z-20 flex -translate-y-1/2 items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] transition-colors hover:text-white sm:right-8"
      >
        Next
        <span className="h-px w-8 bg-current opacity-60 transition-all duration-300 group-hover:w-14 group-hover:opacity-100" />
      </button>

      {/* Static bottom bar — brand meta + slide counter (chrome stays put) */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 border-t border-border/40 px-6 py-6 text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span>Based in New York</span>
            <span aria-hidden className="text-border">/</span>
            <span className="hidden sm:inline">Available Worldwide</span>
            <span aria-hidden className="hidden text-border sm:inline">/</span>
            <span>Est. 2014</span>
          </div>
          <span className="tabular-nums text-foreground/80">
            {String(realIndex + 1).padStart(2, "0")}
            <span className="mx-1 text-border">/</span>
            {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
