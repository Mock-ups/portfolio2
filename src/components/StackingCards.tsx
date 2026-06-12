"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

type Service = {
  no: string;
  tag: string;
  title: string;
  description: string;
  img: string;
  color: string;
  ink: string;
};

const services: Service[] = [
  {
    no: "01",
    tag: "Print",
    title: "Editorial",
    description:
      "Twelve-page stories for magazines — concept, casting direction, and a final edit built to live on the printed page.",
    img: "photo-1509631179647-0177331693ae",
    color: "#c9bba2",
    ink: "#1d160e",
  },
  {
    no: "02",
    tag: "Brand",
    title: "Campaign",
    description:
      "Seasonal campaigns for fashion houses — lookbooks, key art, and the single hero image a label is remembered by.",
    img: "photo-1496217590455-aa63a8350eea",
    color: "#6e3b42",
    ink: "#f1e7d9",
  },
  {
    no: "03",
    tag: "People",
    title: "Portraiture",
    description:
      "Studio and location portraits of designers, models, and muses — quiet, deliberate, and character-first.",
    img: "photo-1475180098004-ca77a66827be",
    color: "#3a4d50",
    ink: "#eaf0ef",
  },
  {
    no: "04",
    tag: "Live",
    title: "Runway & Live",
    description:
      "Backstage, front row, and the show itself — covered with a documentary eye and a same-week turnaround.",
    img: "photo-1485231183945-fffde7cc051e",
    color: "#7a5733",
    ink: "#f5ecdd",
  },
  {
    no: "05",
    tag: "Vision",
    title: "Creative Direction",
    description:
      "Art direction from mood board to final grade — set, styling, and light treated as one shared language.",
    img: "photo-1507680434567-5739c80be1ac",
    color: "#473a54",
    ink: "#efe9f2",
  },
];

const src = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export default function StackingCards() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-24 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-border/60 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (02) — Services
            </p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
              From brief to final frame
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Five ways I work with houses, magazines, and brands — pick the one
            that fits the story you need to tell.
          </p>
        </div>
      </div>

      <div ref={container} className="relative">
        {services.map((service, i) => {
          const targetScale = 1 - (services.length - i) * 0.05;
          return (
            <Card
              key={service.no}
              i={i}
              service={service}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}

type CardProps = {
  i: number;
  service: Service;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
};

function Card({ i, service, progress, range, targetScale }: CardProps) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="sticky top-0 flex h-screen items-center justify-center px-6"
    >
      <motion.div
        style={{
          backgroundColor: service.color,
          color: service.ink,
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="relative flex h-[460px] w-full max-w-4xl origin-top flex-col overflow-hidden rounded-2xl p-6 shadow-2xl shadow-black/40 sm:p-10"
      >
        <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.3em] opacity-70">
          <span className="tabular-nums">{service.no}</span>
          <span>{service.tag}</span>
        </div>

        <h3 className="mt-4 font-display text-3xl sm:text-4xl">
          {service.title}
        </h3>

        <div className="mt-6 flex h-full gap-6 sm:gap-10">
          <div className="flex w-[44%] flex-col">
            <p className="max-w-xs text-sm leading-relaxed opacity-90">
              {service.description}
            </p>
            <a
              href="#contact"
              className="group mt-auto inline-flex items-center gap-2 text-sm"
            >
              <span className="underline-offset-4 group-hover:underline">
                Enquire
              </span>
              <svg
                width="22"
                height="12"
                viewBox="0 0 22 12"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              >
                <path
                  d="M21.5303 6.53033C21.8232 6.23744 21.8232 5.76256 21.5303 5.46967L16.7574 0.696699C16.4645 0.403806 15.9896 0.403806 15.6967 0.696699C15.4038 0.989592 15.4038 1.46447 15.6967 1.75736L19.9393 6L15.6967 10.2426C15.4038 10.5355 15.4038 11.0104 15.6967 11.3033C15.9896 11.5962 16.4645 11.5962 16.7574 11.3033L21.5303 6.53033ZM0 6.75L21 6.75V5.25L0 5.25L0 6.75Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>

          <div className="relative w-[56%] overflow-hidden rounded-xl">
            <motion.div style={{ scale: imageScale }} className="h-full w-full">
              <Image
                fill
                src={src(service.img)}
                alt={`${service.title} — fashion photography by Ansal`}
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
