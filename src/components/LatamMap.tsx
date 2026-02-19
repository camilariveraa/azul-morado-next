import { useState, memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const HIGHLIGHTED_COUNTRIES: Record<string, { name: string; flag: string }> = {
  "484": { name: "México", flag: "🇲🇽" },
  "604": { name: "Perú", flag: "🇵🇪" },
  "170": { name: "Colombia", flag: "🇨🇴" },
  "032": { name: "Argentina", flag: "🇦🇷" },
  "068": { name: "Bolivia", flag: "🇧🇴" },
  "840": { name: "USA", flag: "🇺🇸" },
};

const LATAM_IDS = new Set([
  "076","152","218","600","858","862","328","740","254","320",
  "340","558","188","591","214","332","044","192","388","780",
  "222","084",
]);

const LEGEND = [
  { name: "México", flag: "🇲🇽" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Perú", flag: "🇵🇪" },
  { name: "Argentina", flag: "🇦🇷" },
  { name: "Bolivia", flag: "🇧🇴" },
];

function LatamMap() {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  const getFill = (geoId: string) => {
    if (HIGHLIGHTED_COUNTRIES[geoId]) return "#7C3AED";
    if (LATAM_IDS.has(geoId)) return "#4C1D95";
    return "#3B1578";
  };

  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#1a1a1a]">
        {tooltip && (
          <div
            className="pointer-events-none absolute z-50 rounded-lg bg-gray-900 px-3 py-1.5 text-xs text-white shadow-lg whitespace-nowrap"
            style={{ left: tooltip.x, top: tooltip.y, transform: "translate(-50%, -120%)" }}
          >
            {tooltip.content}
          </div>
        )}
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{ scale: 280, center: [-70, -15] }}
          width={800}
          height={650}
          style={{ width: "100%", height: "100%", background: "transparent" }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies
                .filter((geo) => {
                  const id = geo.id;
                  return HIGHLIGHTED_COUNTRIES[id] || LATAM_IDS.has(id);
                })
                .map((geo) => {
                  const geoId = geo.id;
                  const highlighted = HIGHLIGHTED_COUNTRIES[geoId];
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getFill(geoId)}
                      stroke="#FFFFFF"
                      strokeWidth={0.8}
                      style={{
                        default: {
                          outline: "none",
                          transition: "all 0.2s ease",
                          filter: highlighted ? "drop-shadow(0 2px 6px rgba(124,58,237,0.4))" : "none",
                        },
                        hover: {
                          outline: "none",
                          fill: "#8B5CF6",
                          cursor: "pointer",
                          filter: "drop-shadow(0 2px 8px rgba(139,92,246,0.5))",
                        },
                        pressed: { outline: "none" },
                      }}
                      onMouseMove={(evt) => {
                        const rect = (evt.currentTarget as SVGElement).closest("div")?.getBoundingClientRect();
                        if (!rect) return;
                        const x = evt.clientX - rect.left;
                        const y = evt.clientY - rect.top;
                        const name = highlighted
                          ? `${highlighted.name} ${highlighted.flag}`
                          : geo.properties.name || "País";
                        setTooltip({ x, y, content: name });
                      }}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  );
                })
            }
          </Geographies>
        </ComposableMap>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 px-2">
        {LEGEND.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-sm text-foreground">
            <span className="inline-block h-3 w-3 rounded-sm shrink-0" style={{ backgroundColor: "#7C3AED" }} />
            <span>{item.flag} {item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(LatamMap);
