import { Lang, UI_COPY } from "../data/translations";

interface RunningMarqueeProps {
  lang: Lang;
}

export function RunningMarquee({ lang }: RunningMarqueeProps) {
  const items = UI_COPY.marquee.items[lang];

  return (
    <div
      className="marquee-wrapper w-full overflow-hidden bg-[#141416] border-y border-zinc-800/90 py-3.5 select-none"
      aria-label="BAZIKO PREMIUM Highlights"
    >
      <div className="animate-baziko-marquee">
        <div className="flex items-center gap-8 px-4 shrink-0">
          {items.map((text, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-zinc-200 whitespace-nowrap">
                {text}
              </span>
              <span aria-hidden="true" className="text-xs text-[#C5A059]">
                /
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-8 px-4 shrink-0" aria-hidden="true">
          {items.map((text, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-zinc-200 whitespace-nowrap">
                {text}
              </span>
              <span className="text-xs text-[#C5A059]">/</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
