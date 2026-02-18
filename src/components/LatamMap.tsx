import { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// ISO numeric codes for the countries where Next operates
const NEXT_COUNTRIES: Record<string, string> = {
  "170": "Colombia",
  "484": "México",
  "604": "Perú",
  "152": "Chile",
  "32": "Argentina",
  "858": "Uruguay",
  "862": "Venezuela",
  "218": "Ecuador",
  "68": "Bolivia",
  "600": "Paraguay",
};

export function LatamMap() {
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <div style={{ position: "relative", width: "100%", padding: "12px 12px 4px" }}>
      {/* Tooltip */}
      {tooltip && (
        <div
          style={{
            position: "absolute",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            padding: "4px 12px",
            borderRadius: 8,
            background: "rgba(139, 92, 246, 0.2)",
            border: "1px solid rgba(139, 92, 246, 0.4)",
            color: "hsl(252, 65%, 75%)",
            fontSize: 13,
            fontWeight: 500,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {tooltip}
        </div>
      )}

      {/*
        We use a wide viewBox so the natural earth projection has room.
        The map is centered on Latin America (roughly -70°lon, -15°lat)
        with a scale that fits Mexico at top and Argentina/Chile at bottom.
      */}
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{
            rotate: [70, 5, 0],
            scale: 220,
            translate: [280, 380],
          }}
          width={560}
          height={900}
          style={{ width: "100%", height: "auto", display: "block" }}
        >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies
              .filter((geo) => {
                const id = geo.id as string;
                if (id in NEXT_COUNTRIES) return true;
                const bbox = geo.bbox;
                if (!bbox) return false;
                const lon = (bbox[0] + bbox[2]) / 2;
                const lat = (bbox[1] + bbox[3]) / 2;
                // Americas region
                return lon >= -120 && lon <= -34 && lat >= -58 && lat <= 34;
              })
              .map((geo) => {
                const id = geo.id as string;
                const isNext = id in NEXT_COUNTRIES;
                const name = NEXT_COUNTRIES[id] ?? geo.properties.name;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => isNext && setTooltip(name)}
                    onMouseLeave={() => setTooltip(null)}
                    style={{
                      default: {
                        fill: isNext
                          ? "hsl(252, 65%, 62%)"
                          : "hsl(223, 20%, 28%)",
                        stroke: "hsl(223, 30%, 10%)",
                        strokeWidth: 0.5,
                        outline: "none",
                      },
                      hover: {
                        fill: isNext
                          ? "hsl(211, 100%, 65%)"
                          : "hsl(223, 20%, 36%)",
                        stroke: "hsl(223, 30%, 10%)",
                        strokeWidth: 0.5,
                        outline: "none",
                        cursor: isNext ? "pointer" : "default",
                      },
                      pressed: {
                        fill: isNext
                          ? "hsl(252, 65%, 50%)"
                          : "hsl(223, 20%, 28%)",
                        outline: "none",
                      },
                    }}
                  />
                );
              })
          }
        </Geographies>
      </ComposableMap>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          paddingBottom: 10,
          fontSize: 12,
          color: "hsl(223, 15%, 60%)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: 3,
              background: "hsl(252, 65%, 62%)",
            }}
          />
          Países donde opera Next
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: 3,
              background: "hsl(223, 20%, 28%)",
            }}
          />
          Próximamente
        </span>
      </div>
    </div>
  );
}
