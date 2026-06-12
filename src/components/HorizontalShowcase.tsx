"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { scroll } from "motion";

type Panel = {
  word: string;
  caption: string;
  id: string;
  bg: string; // panel background
  ink: string; // word / caption colour
};

/* Editorial colour pages — each a single word from the studio's ethos. */
const panels: Panel[] = [
  {
    word: "LIGHT",
    caption: "The first material",
    id: "photo-1529139574466-a303027c1d8b",
    bg: "#cbbda4",
    ink: "#1d160e",
  },
  {
    word: "FORM",
    caption: "Cloth becomes line",
    id: "photo-1534528741775-53994a69daeb",
    bg: "#2a2521",
    ink: "#ece3d4",
  },
  {
    word: "MOOD",
    caption: "Tension over noise",
    id: "photo-1488161628813-04466f872be2",
    bg: "#5b333a",
    ink: "#f0e6d8",
  },
  {
    word: "MOTION",
    caption: "Stillness, held",
    id: "photo-1502823403499-6ccfcf4fb453",
    bg: "#34424a",
    ink: "#e9efef",
  },
  {
    word: "GRACE",
    caption: "The decisive frame",
    id: "photo-1517841905240-472988babdf9",
    bg: "#6f4e2e",
    ink: "#f4ebdb",
  },
];

const src = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=620&h=820&q=80`;

export default function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const words = Array.from(
      track.querySelectorAll<HTMLElement>("[data-word]"),
    );
    const n = panels.length;

    // Scroll-linked: pin the track and translate it right → left, while each
    // giant word drifts (parallax) as its panel crosses the viewport.
    const stop = scroll(
      (progress: number) => {
        track.style.transform = `translateX(-${progress * (n - 1) * 100}vw)`;
        words.forEach((word, i) => {
          const centre = i / (n - 1);
          const x = (centre - progress) * (n - 1) * 720;
          word.style.transform = `translateX(${x}px)`;
        });
      },
      { target: section, offset: ["start start", "end end"] },
    );

    return () => stop();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[500vh] overflow-x-clip">
      <ul
        ref={trackRef}
        className="sticky top-0 flex h-svh will-change-transform"
      >
        {panels.map((p) => (
          <li
            key={p.word}
            className="relative flex h-svh w-screen shrink-0 flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: p.bg }}
          >
            <span
              className="absolute left-6 top-24 text-[0.7rem] uppercase tracking-[0.3em] opacity-70"
              style={{ color: p.ink }}
            >
              {p.caption}
            </span>
            <span
              className="absolute right-6 top-24 text-[0.7rem] tabular-nums tracking-[0.3em] opacity-70"
              style={{ color: p.ink }}
            >
              {String(panels.indexOf(p) + 1).padStart(2, "0")} / 05
            </span>

            <h2
              data-word
              className="relative bottom-4 z-0 select-none font-display text-[22vw] font-semibold leading-none will-change-transform"
              style={{ color: p.ink }}
            >
              {p.word}
            </h2>

            <Image
              src={src(p.id)}
              alt={`${p.word} — editorial frame`}
              width={620}
              height={820}
              className="absolute bottom-0 left-1/2 z-10 h-auto w-[240px] -translate-x-1/2 object-cover shadow-2xl shadow-black/30 sm:w-[320px] 2xl:w-[440px]"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
