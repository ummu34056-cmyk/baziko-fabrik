import { useState } from "react";
import { ExternalLink, MapPin, Minus, Navigation, Plus, RotateCcw } from "lucide-react";
import { Lang, UI_COPY } from "../data/translations";

interface TwoGisMapProps {
  lang: Lang;
}

export function TwoGisMap({ lang }: TwoGisMapProps) {
  const [zoom, setZoom] = useState<number>(1);
  const copy = UI_COPY.map2gis;

  const twoGisUrl = "https://2gis.kg/bishkek?m=74.5698%2C42.8746%2F13";
  const twoGisRouteUrl = "https://2gis.kg/bishkek/directions/points/%7C74.5698%2C42.8746";

  return (
    <div className="bg-[#141416] border border-zinc-800 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C5A059]">
            {copy.label[lang]}
          </p>
          <p className="text-sm text-zinc-200 mt-0.5">{copy.address[lang]}</p>
        </div>
        <span className="text-xs font-mono tabular-nums text-zinc-400">
          42.8746° N · 74.5698° E
        </span>
      </div>

      {/* Interactive Architectural Bishkek 2GIS Map Viewport */}
      <div className="relative h-56 w-full bg-[#0D0E10] overflow-hidden select-none">
        <div
          className="w-full h-full transition-transform duration-200 ease-out origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          <svg
            viewBox="0 0 600 260"
            className="w-full h-full"
            role="img"
            aria-label={copy.address[lang]}
          >
            {/* Subtle Urban Blocks */}
            <rect width="600" height="260" fill="#0D0E10" />
            <g stroke="#1F2126" strokeWidth="1">
              <line x1="0" y1="45" x2="600" y2="45" />
              <line x1="0" y1="95" x2="600" y2="95" />
              <line x1="0" y1="150" x2="600" y2="150" />
              <line x1="0" y1="205" x2="600" y2="205" />
              <line x1="90" y1="0" x2="90" y2="260" />
              <line x1="185" y1="0" x2="185" y2="260" />
              <line x1="295" y1="0" x2="295" y2="260" />
              <line x1="410" y1="0" x2="410" y2="260" />
              <line x1="515" y1="0" x2="515" y2="260" />
            </g>

            {/* Primary Arterial Corridors (Chuy / Manas / Industrial Ring) */}
            <g stroke="#2C2F36" strokeWidth="3.5" fill="none">
              <path d="M 0 130 Q 220 120, 600 138" />
              <path d="M 295 0 L 295 260" />
              <path d="M 70 260 Q 190 155, 360 15" />
            </g>

            {/* Subtle Gold Logistics Ring */}
            <circle
              cx="295"
              cy="128"
              r="52"
              fill="none"
              stroke="#C5A059"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle
              cx="295"
              cy="128"
              r="96"
              fill="none"
              stroke="#C5A059"
              strokeOpacity="0.12"
              strokeWidth="1"
            />

            {/* Street Labels */}
            <text x="24" y="122" fill="#71717A" fontSize="9" fontFamily="monospace">
              пр. Чуй / Chuy Ave
            </text>
            <text x="304" y="24" fill="#71717A" fontSize="9" fontFamily="monospace">
              пр. Манаса
            </text>
            <text x="418" y="220" fill="#71717A" fontSize="9" fontFamily="monospace">
              Бишкек · 2ГИС
            </text>
          </svg>
        </div>

        {/* Center Factory Pin Overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center -mt-4">
            <div className="px-3 py-1.5 bg-[#0A0A0B]/95 border border-[#C5A059] rounded-md shadow-lg text-center">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                BAZIKO PREMIUM
              </p>
            </div>
            <div className="w-8 h-8 -mt-1 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#C5A059] fill-[#C5A059]/20" />
            </div>
          </div>
        </div>

        {/* Map Zoom Controls */}
        <div className="absolute right-3 bottom-3 flex flex-col gap-1 bg-[#0A0A0B]/90 border border-zinc-800 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in"
            className="p-1.5 text-zinc-300 hover:text-white rounded transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out"
            className="p-1.5 text-zinc-300 hover:text-white rounded transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            className="p-1.5 text-zinc-300 hover:text-white rounded transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-400">{copy.corridor[lang]}</p>
        <div className="flex items-center gap-2">
          <a
            href={twoGisRouteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 border border-zinc-700 hover:border-[#C5A059] rounded-md transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{copy.routeBtn[lang]}</span>
          </a>
          <a
            href={twoGisUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-md transition-colors whitespace-nowrap"
          >
            <span>{copy.openBtn[lang]}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
