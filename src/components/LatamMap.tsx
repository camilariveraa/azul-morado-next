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
  "124": { name: "Canadá", flag: "🇨🇦" },
};

const AMERICAS_IDS = new Set([
  "840","124","484","170","604","032","068",
  "076","152","218","600","858","862","328","740","254","320",
  "340","558","188","591","214","332","044","192","388","780",
  "222","084","630","238","533","136","052",
  "660","670","500","796","092","850",
]);

const LEGEND = [
  { name: "México", flag: "🇲🇽" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Perú", flag: "🇵🇪" },
  { name: "Argentina", flag: "🇦🇷" },
  { name: "Bolivia", flag: "🇧🇴" },
  { name: "USA", flag: "🇺🇸" },
  { name: "Canadá", flag: "🇨🇦" },
];

function LatamMap() {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  return (
    <div className="w-full flex flex-col">
      <div
        className="relative w-full overflow-hidden"
        style={{
          minHeight: 420,
          background: "radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)",
        }}
      >
        {tooltip && (
          <div
            className="pointer-events-none absolute z-50 rounded-lg bg-gray-900/90 px-3 py-1.5 text-xs text-white shadow-lg whitespace-nowrap"
            style={{ left: tooltip.x, top: tooltip.y, transform: "translate(-50%, -120%)" }}
          >
            {tooltip.content}
          </div>
        )}
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{ scale: 220, center: [-75, 0] }}
          width={800}
          height={850}
          style={{ width: "100%", height: "100%", background: "transparent" }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies
                .filter((geo) => AMERICAS_IDS.has(geo.id))
                .map((geo) => {
                  const highlighted = HIGHLIGHTED_COUNTRIES[geo.id];
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={highlighted ? "#7C3AED" : "transparent"}
                      stroke="#FFFFFF"
                      strokeWidth={highlighted ? 1 : 0.8}
                      style={{
                        default: {
                          outline: "none",
                          transition: "all 0.2s ease",
                          filter: highlighted ? "drop-shadow(0 2px 6px rgba(124,58,237,0.4))" : "none",
                        },
                        hover: {
                          outline: "none",
                          fill: highlighted ? "#8B5CF6" : "rgba(139,92,246,0.15)",
                          cursor: "pointer",
                          filter: highlighted ? "drop-shadow(0 2px 8px rgba(139,92,246,0.5))" : "none",
                        },
                        pressed: { outline: "none" },
                      }}
                      onMouseMove={(evt) => {
                        const rect = (evt.currentTarget as SVGElement).closest("div")?.getBoundingClientRect();
                        if (!rect) return;
                        setTooltip({
                          x: evt.clientX - rect.left,
                          y: evt.clientY - rect.top,
                          content: highlighted ? `${highlighted.name} ${highlighted.flag}` : geo.properties.name || "País",
                        });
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
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
        {LEGEND.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5 text-xs whitespace-nowrap">
            <span className="inline-block h-1.5 w-1.5 rounded-full shrink-0 bg-violet-600" />
            <span className="text-gray-500">{item.flag}</span>
            <span className="text-gray-300">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(LatamMap);
