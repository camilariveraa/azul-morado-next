import { useState, memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const HIGHLIGHTED_COUNTRIES: Record<string, { name: string; flag: string; color: string }> = {
  "484": { name: "México", flag: "🇲🇽", color: "#F59E0B" },
  "604": { name: "Perú", flag: "🇵🇪", color: "#10B981" },
  "170": { name: "Colombia", flag: "🇨🇴", color: "#3B82F6" },
  "032": { name: "Argentina", flag: "🇦🇷", color: "#8B5CF6" },
  "068": { name: "Bolivia", flag: "🇧🇴", color: "#EF4444" },
  "840": { name: "USA", flag: "🇺🇸", color: "#6B7280" },
};

// Latin American country IDs to show in neutral gray
const LATAM_IDS = new Set([
  "076","152","218","600","858","862","328","740","254","320",
  "340","558","188","591","214","332","044","192","388","780",
  "222","084",
]);

const LEGEND = [
  { name: "México", flag: "🇲🇽", color: "#F59E0B" },
  { name: "Colombia", flag: "🇨🇴", color: "#3B82F6" },
  { name: "Perú", flag: "🇵🇪", color: "#10B981" },
  { name: "Argentina", flag: "🇦🇷", color: "#8B5CF6" },
  { name: "Bolivia", flag: "🇧🇴", color: "#EF4444" },
];

function LatamMap() {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  const getFill = (geoId: string) => {
    if (HIGHLIGHTED_COUNTRIES[geoId]) return HIGHLIGHTED_COUNTRIES[geoId].color;
    if (LATAM_IDS.has(geoId)) return "#D1D5DB";
    return "#E5E7EB";
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Map */}
      <div className="relative w-full rounded-2xl overflow-hidden" style={{ backgroundColor: "#EFF6FF", minHeight: 500 }}>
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
          projectionConfig={{ scale: 220, center: [-70, -15] }}
          width={800}
          height={600}
          style={{ width: "100%", height: "auto" }}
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
                      strokeWidth={0.5}
                      style={{
                        default: {
                          outline: "none",
                          transition: "all 0.2s ease",
                          filter: highlighted ? "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" : "none",
                        },
                        hover: {
                          outline: "none",
                          filter: "brightness(0.85) drop-shadow(0 2px 6px rgba(0,0,0,0.3))",
                          cursor: "pointer",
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
          <div key={item.name} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-block h-3 w-3 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
            <span>{item.flag} {item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(LatamMap);
