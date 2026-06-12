"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

type Item = {
  id: number;
  url: string;
  full: string;
  title: string;
  description: string;
  tags: string[];
};

const img = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const make = (
  id: number,
  photo: string,
  title: string,
  description: string,
  tags: string[],
): Item => ({
  id,
  url: img(photo, 800),
  full: img(photo, 1200),
  title,
  description,
  tags,
});

const items: Item[] = [
  make(1, "photo-1483985988355-763728e1935b", "Maison Noir", "Sharp tailoring against a bare studio wall, lit hard from the left.", ["Tailoring", "Studio", "Hard light"]),
  make(2, "photo-1539109136881-3be0616acf4b", "After Hours", "Silk and shadow in a midnight editorial shot on location.", ["Silk", "Night", "Editorial"]),
  make(3, "photo-1515886657613-9f3515b0c78f", "Atelier Study", "A quiet fitting-room moment caught between two looks.", ["Atelier", "Backstage", "Mood"]),
  make(4, "photo-1492288991661-058aa541ff43", "Concrete Bloom", "Couture set against raw concrete and flat grey daylight.", ["Couture", "Concrete", "Daylight"]),
  make(5, "photo-1485968579580-b6d095142e6e", "Silver Season", "Metallics and movement held under a cold key light.", ["Metallic", "Motion", "Cold light"]),
  make(6, "photo-1469334031218-e382a71b716b", "Northbound", "Outerwear on a windswept street, caught mid-stride.", ["Street", "Outerwear", "Wind"]),
  make(7, "photo-1529139574466-a303027c1d8b", "The Suit", "A menswear portrait where posture is the whole subject.", ["Menswear", "Portrait", "Posture"]),
  make(8, "photo-1534528741775-53994a69daeb", "Gaze", "A close beauty frame — skin, and a single catchlight.", ["Beauty", "Close-up", "Catchlight"]),
  make(9, "photo-1488161628813-04466f872be2", "Cold Press", "Monochrome menswear with the grain left in on purpose.", ["Monochrome", "Menswear", "Grain"]),
  make(10, "photo-1502823403499-6ccfcf4fb453", "Profile", "A profile study, turned a few degrees off the light.", ["Profile", "Study", "Light"]),
  make(11, "photo-1517841905240-472988babdf9", "Afterglow", "Warm low sun across a loose, unguarded final look.", ["Golden hour", "Relaxed", "Warm"]),
];

function Gallery({
  index,
  setIndex,
  setOpen,
}: {
  index: number;
  setIndex: (i: number) => void;
  setOpen: (o: boolean) => void;
}) {
  return (
    <div className="mx-auto flex w-fit gap-1 px-6 pb-20 pt-10 md:gap-2">
      {items.map((item, i) => (
        <motion.img
          key={item.id}
          whileTap={{ scale: 0.96 }}
          className={`h-[240px] shrink-0 cursor-pointer rounded-2xl object-cover transition-[width] duration-300 ease-in-out ${
            index === i
              ? "w-[260px]"
              : "w-[16px] sm:w-[24px] md:w-[36px] xl:w-[54px]"
          }`}
          onMouseEnter={() => setIndex(i)}
          onClick={() => {
            setIndex(i);
            setOpen(true);
          }}
          src={item.url}
          alt={item.title}
          layoutId={String(item.id)}
        />
      ))}
    </div>
  );
}

export default function ImageAccordion() {
  const [index, setIndex] = useState(5);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  const active = items[index];

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-24 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-border/60 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Gallery — The Contact Sheet
            </p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
              Frame by frame
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Hover to open a frame; click to see it full. A quick pass through
            the edit.
          </p>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <Gallery index={index} setIndex={setIndex} setOpen={setOpen} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 grid place-content-center bg-black/60 p-6 backdrop-blur-lg"
          >
            <div onClick={(e) => e.stopPropagation()}>
              <motion.div
                layoutId={String(active.id)}
                className="relative aspect-square w-[min(440px,84vw)] cursor-default overflow-hidden rounded-2xl"
              >
                <Image
                  src={active.full}
                  width={440}
                  height={440}
                  alt={active.title}
                  className="h-full w-full rounded-2xl object-cover"
                />
                <article className="absolute inset-x-0 bottom-0 bg-black/45 p-4 text-white backdrop-blur-md">
                  <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
                    {active.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <motion.h3
                    initial={{ scaleY: 0.2, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0.2, opacity: 0 }}
                    transition={{ duration: 0.2, delay: 0.2 }}
                    className="origin-bottom font-display text-2xl"
                  >
                    {active.title}
                  </motion.h3>
                  <motion.p
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2, delay: 0.2 }}
                    className="mt-1 text-sm leading-snug text-white/85"
                  >
                    {active.description}
                  </motion.p>
                </article>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
