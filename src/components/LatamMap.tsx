import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// ISO numeric codes for the countries where Next operates
const NEXT_COUNTRIES: Record<string, string> = {
  "170": "Colombia",
  "484": "México",
  "604": "Perú",
  "152": "Chile",
  "32":  "Argentina",
  "858": "Uruguay",
  "862": "Venezuela",
  "218": "Ecuador",
  "68":  "Bolivia",
  "600": "Paraguay",
  "724": "España", // bonus
};

// Countries in the Latin America region we want to show
const LATAM_BBOX = {
  minLat: -60,
  maxLat: 33,
  minLon: -120,
  maxLon: -33,
};

function isLatam(geo: { properties: { name: string } }) {
  // We'll rely on the composable map's projection center+scale to crop
  return true;
}

export function LatamMap() {
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Tooltip */}
      {tooltip && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/40 text-primary text-sm font-medium pointer-events-none">
          {tooltip}
        </div>
      )}

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [-65, -15],
          scale: 420,
        }}
        style={{ width: "100%", height: "100%" }}
        height={480}
      >
        <ZoomableGroup zoom={1} center={[-65, -15]} minZoom={1} maxZoom={1}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const id = geo.id as string;
                const isNext = id in NEXT_COUNTRIES;
                const name = NEXT_COUNTRIES[id] ?? geo.properties.name;

                // Only render countries in the Americas + Spain
                const center = [
                  (geo.bbox?.[0] + geo.bbox?.[2]) / 2,
                  (geo.bbox?.[1] + geo.bbox?.[3]) / 2,
                ];
                const lon = center[0];
                const lat = center[1];

                const inRegion =
                  lon >= -120 &&
                  lon <= -33 &&
                  lat >= -60 &&
                  lat <= 33;

                if (!inRegion && id !== "724") return null;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => isNext && setTooltip(name)}
                    onMouseLeave={() => setTooltip(null)}
                    style={{
                      default: {
                        fill: isNext
                          ? "hsl(252 65% 66% / 0.6)"
                          : "hsl(223 30% 14%)",
                        stroke: "hsl(223 47% 5%)",
                        strokeWidth: 0.5,
                        outline: "none",
                        transition: "fill 0.2s",
                      },
                      hover: {
                        fill: isNext
                          ? "hsl(211 100% 65% / 0.85)"
                          : "hsl(223 30% 20%)",
                        stroke: "hsl(223 47% 5%)",
                        strokeWidth: 0.5,
                        outline: "none",
                        cursor: isNext ? "pointer" : "default",
                      },
                      pressed: {
                        fill: isNext
                          ? "hsl(252 65% 56% / 0.9)"
                          : "hsl(223 30% 14%)",
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-primary/60" />
          Países donde opera Next
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-card border border-border" />
          Próximamente
        </span>
      </div>
    </div>
  );
}
