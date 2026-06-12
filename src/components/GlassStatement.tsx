import Image from "next/image";
import type { CSSProperties, FC, ReactNode } from "react";
import GlassSurfaceBase from "@/components/GlassSurface";

// GlassSurface is a JS component (numeric defaults make `width` infer as number);
// give it a real signature so a responsive string width is accepted.
type GlassSurfaceProps = {
  children?: ReactNode;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  borderWidth?: number;
  brightness?: number;
  opacity?: number;
  blur?: number;
  displace?: number;
  backgroundOpacity?: number;
  saturation?: number;
  distortionScale?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  className?: string;
  style?: CSSProperties;
};
const GlassSurface = GlassSurfaceBase as unknown as FC<GlassSurfaceProps>;

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const backdrop = [
  "photo-1485125639709-a60c3a500bf1",
  "photo-1469460340997-2f854421e72f",
  "photo-1488716820095-cbe80883c496",
  "photo-1515372039744-b8f02a3ae446",
  "photo-1504703395950-b89145a5425b",
  "photo-1502716119720-b23a93e5fe1b",
];

export default function GlassStatement() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center justify-center overflow-hidden bg-background px-6 py-28">
      {/* Fashion filmstrip backdrop — refracted through the glass */}
      <div className="absolute inset-0 -z-20 grid auto-rows-fr grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {backdrop.map((id, i) => (
          <div key={i} className="relative">
            <Image
              src={img(id)}
              alt=""
              fill
              sizes="(min-width: 1024px) 17vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-background/45" />

      {/* Glass card */}
      <div className="w-full max-w-2xl">
        <GlassSurface
          width="100%"
          height={340}
          borderRadius={28}
          backgroundOpacity={0.28}
          blur={12}
          brightness={62}
          opacity={0.9}
          className="mx-auto"
        >
          <div className="px-8 py-10 text-center sm:px-14">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/70">
              Studio Note
            </p>
            <p className="font-display text-2xl leading-snug text-white sm:text-[2rem]">
              &ldquo;Clothes are characters. Light is the only honest
              narrator.&rdquo;
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/60">
              — Ansal
            </p>
          </div>
        </GlassSurface>
      </div>
    </section>
  );
}
