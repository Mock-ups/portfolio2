import type { FC } from "react";
import FlowingMenuBase from "@/components/FlowingMenu";

type ArchiveItem = { text: string; image: string };

type FlowingMenuProps = {
  items: ArchiveItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
};

// FlowingMenu is a JS component (`items = []` infers as never[]); give it a real signature.
const FlowingMenu = FlowingMenuBase as unknown as FC<FlowingMenuProps>;

const chip = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

/* Editorial series, filed by story — hover any row to preview the work. */
const archive = [
  { text: "Nocturne", image: chip("photo-1469504512102-900f29606341") },
  { text: "Cold Press", image: chip("photo-1503342217505-b0a15ec3261c") },
  { text: "Gilded Age", image: chip("photo-1494790108377-be9c29b29330") },
  { text: "Salt Air", image: chip("photo-1506634572416-48cdfe530110") },
  { text: "Afterglow", image: chip("photo-1539109136881-3be0616acf4b") },
];

export default function ArchiveMenu() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-24 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-border/60 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Explore — The Archive
            </p>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
              Browse the series
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Five years of editorials and campaigns, filed by story. Hover a row
            to preview the frames.
          </p>
        </div>
      </div>

      <div className="h-[80vh] w-full">
        <FlowingMenu
          items={archive}
          speed={14}
          bgColor="#16130f"
          textColor="#f5efe4"
          marqueeBgColor="#cbbda4"
          marqueeTextColor="#1d160e"
          borderColor="#34302a"
        />
      </div>
    </section>
  );
}
