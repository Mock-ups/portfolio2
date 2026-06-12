import Image from "next/image";
import GradualBlur from "@/components/GradualBlur";
import HeroCarousel from "@/components/HeroCarousel";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import StackingCards from "@/components/StackingCards";
import GlassStatement from "@/components/GlassStatement";
import ArchiveMenu from "@/components/ArchiveMenu";
import ImageAccordion from "@/components/ImageAccordion";

/* --- Placeholder imagery (real Unsplash photos — swap for the photographer's own) --- */
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const PORTRAIT = "photo-1524504388940-b1c1722653e1";

const works = [
  { id: "photo-1483985988355-763728e1935b", title: "Maison Noir", kind: "Campaign", year: "2025" },
  { id: "photo-1539109136881-3be0616acf4b", title: "After Hours", kind: "Editorial", year: "2025" },
  { id: "photo-1515886657613-9f3515b0c78f", title: "Atelier", kind: "Lookbook", year: "2024" },
  { id: "photo-1492288991661-058aa541ff43", title: "Concrete Bloom", kind: "Editorial", year: "2024" },
  { id: "photo-1485968579580-b6d095142e6e", title: "Silver Season", kind: "Campaign", year: "2024" },
  { id: "photo-1469334031218-e382a71b716b", title: "Northbound", kind: "Editorial", year: "2023" },
];

const clients = [
  "Vogue Italia",
  "Maison Margiela",
  "Dior",
  "Hermès",
  "SSENSE",
  "Acne Studios",
];

const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <>
      {/* ───────────────────────── Header ───────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-display text-lg font-medium tracking-[0.2em] text-foreground"
          >
            ANSAL
          </a>
          <nav className="hidden items-center gap-10 sm:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="text-xs uppercase tracking-[0.25em] text-foreground underline-offset-4 hover:underline"
          >
            Book
          </a>
        </div>
      </header>

      {/* ───────────────────────── Hero (carousel) ───────────────────────── */}
      <HeroCarousel />

      {/* ───────────────────────── Clients strip ───────────────────────── */}
      <div className="border-y border-border/60 bg-background">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6 text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-foreground/80">Selected clients —</span>
          {clients.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>

      {/* ───────────────────────── Selected Work ───────────────────────── */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mb-14 flex flex-col gap-6 border-b border-border/60 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (01) — Selected Work
            </p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
              Recent campaigns &amp; editorials
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            A selection of stories shot across studios and cities between 2023
            and 2025.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, i) => (
            <a key={work.id} href="#work" className="group block">
              <figure className="relative aspect-4/5 overflow-hidden bg-muted">
                <Image
                  src={img(work.id, 1000)}
                  alt={`${work.title} — ${work.kind}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 text-xs tabular-nums tracking-widest text-white/70 mix-blend-difference">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figure>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-lg">{work.title}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {work.kind} · {work.year}
                </span>
              </figcaption>
            </a>
          ))}
        </div>
      </section>

      {/* ──────────────── Horizontal scroll — studio ethos ──────────────── */}
      <HorizontalShowcase />

      {/* ──────────────── Stacking cards — services ──────────────── */}
      <StackingCards />

      {/* ──────────────── Glass surface — studio note over imagery ──────────────── */}
      <GlassStatement />

      {/* ──────────────── Flowing menu — archive index ──────────────── */}
      <ArchiveMenu />

      {/* ──────────────── Image accordion — contact sheet ──────────────── */}
      <ImageAccordion />

      {/* ───────────────────────── About ───────────────────────── */}
      <section id="about" className="border-t border-border/60 bg-card/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
          <figure className="relative aspect-4/5 overflow-hidden bg-muted lg:order-last">
            <Image
              src={img(PORTRAIT, 1200)}
              alt="Portrait of photographer Ansal"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (03) — About
            </p>
            <h2 className="max-w-md font-display text-4xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">
              A photographer chasing light and form.
            </h2>
            <div className="mt-8 max-w-md space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Ansal is a fashion and editorial photographer working
                between New York and Paris. His work lives in the space between
                stillness and movement — clothing as character, the body as
                line, light as the only honest narrator.
              </p>
              <p>
                Over the past decade he has photographed campaigns, runway, and
                cover stories for houses and magazines, always favouring mood
                over noise and the single, decisive frame.
              </p>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Experience
                </dt>
                <dd className="mt-2 font-display text-3xl">10+ yrs</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Editorials
                </dt>
                <dd className="mt-2 font-display text-3xl">120+</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Covers
                </dt>
                <dd className="mt-2 font-display text-3xl">24</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section
        id="contact"
        className="relative mx-auto max-w-7xl px-6 py-28 text-center sm:py-40"
      >
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          (04) — Contact
        </p>
        <h2 className="mx-auto max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
          Let’s create something{" "}
          <span className="italic font-normal">timeless.</span>
        </h2>
        <a
          href="mailto:studio@ansal.com"
          className="mt-10 inline-block font-display text-2xl underline decoration-border decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground sm:text-3xl"
        >
          studio@ansal.com
        </a>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <a href="#" className="transition-colors hover:text-foreground">
            Instagram
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            Behance
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            +1 (212) 555 0142
          </a>
        </div>
      </section>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:flex-row">
          <span>© 2026 Ansal — Fashion &amp; Editorial</span>
          <a href="#" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* ───── GradualBlur — cinematic blur fixed to the bottom of the screen ───── */}
      <GradualBlur
        target="page"
        position="bottom"
        height="7rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />
    </>
  );
}
