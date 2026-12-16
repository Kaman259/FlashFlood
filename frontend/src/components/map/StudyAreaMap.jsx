import "leaflet/dist/leaflet.css";

<<<<<<< HEAD
import L from "leaflet";
import { useEffect, useRef, useState } from "react";

import {
  Circle,
=======
import { useEffect, useState } from "react";

import {
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  CircleMarker,
  MapContainer,
  Polygon,
  Popup,
  TileLayer,
  Tooltip,
<<<<<<< HEAD
  useMap,
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
} from "react-leaflet";

import {
  PROTOTYPE_AFFECTED_AREA,
  PROTOTYPE_SHELTERS,
  STUDY_LOCATIONS,
} from "./studyAreaData.js";

function toPosition(location) {
  return [location.latitude, location.longitude];
}

const STUDY_BOUNDS = [
  toPosition(STUDY_LOCATIONS.upstream),
  toPosition(STUDY_LOCATIONS.downstream),
  ...PROTOTYPE_AFFECTED_AREA.positions,
  ...PROTOTYPE_SHELTERS.map(toPosition),
];

const DOWNSTREAM_STYLE = {
  color: "#38bdf8",
  fillColor: "#0284c7",
  fillOpacity: 0.86,
  weight: 2,
};

const UPSTREAM_STYLE = {
  color: "#c4b5fd",
  fillColor: "#7c3aed",
  fillOpacity: 0.86,
  weight: 2,
};

const AFFECTED_AREA_STYLE = {
  color: "#94a3b8",
  fillColor: "#475569",
  fillOpacity: 0.24,
  weight: 2,
};

const SHELTER_STYLE = {
  color: "#f8fafc",
  fillColor: "#334155",
  fillOpacity: 0.95,
  weight: 2,
};

<<<<<<< HEAD
const LEVEL_FLOOR = { YELLOW: 0.25, ORANGE: 0.5, RED: 0.75 };
const IMPACT_STYLE = {
  YELLOW: { color: "#facc15", label: "LOW" },
  ORANGE: { color: "#fb923c", label: "SIGNIFICANT" },
  RED: { color: "#f87171", label: "SEVERE" },
};

function computeImpact(risk, telemetry) {
  const level = risk?.risk_level;
  const style = IMPACT_STYLE[level];

  if (!style) {
    return null;
  }

  const riverLevel = Number(telemetry?.river_level_m);
  const fromRiver = Number.isFinite(riverLevel)
    ? (riverLevel - 1.0) / 3.6
    : 0;
  const stress = Math.min(1, Math.max(LEVEL_FLOOR[level], fromRiver));
  const outerKm = 1.5 + 11.5 * stress;

  return {
    level,
    color: style.color,
    label: style.label,
    outerKm,
    innerKm: outerKm * 0.45,
    riverLevel: Number.isFinite(riverLevel) ? riverLevel : null,
  };
}

function MapView({ mode, outerKm }) {
  const map = useMap();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }

    if (mode === "impact" && outerKm != null) {
      const bounds = L.circle(toPosition(STUDY_LOCATIONS.downstream), {
        radius: outerKm * 1000,
      }).getBounds();
      map.flyToBounds(bounds, { padding: [30, 30], duration: 0.8 });
    } else {
      map.flyToBounds(STUDY_BOUNDS, {
        padding: [40, 40],
        maxZoom: 10,
        duration: 0.8,
      });
    }
  }, [map, mode, outerKm]);

  return null;
}

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
function ReferencePoint({ location, style, tooltipClassName }) {
  return (
    <CircleMarker
      center={toPosition(location)}
      radius={8}
      pathOptions={style}
    >
      <Tooltip
        permanent
        direction="top"
        offset={[0, -8]}
        opacity={1}
        className={tooltipClassName}
      >
        {location.name}
      </Tooltip>

      <Popup>
        <strong>{location.name}</strong>
        <br />
        {location.role}
      </Popup>
    </CircleMarker>
  );
}

function PrototypeShelter({ shelter }) {
  return (
    <CircleMarker
      center={toPosition(shelter)}
      radius={6}
      pathOptions={SHELTER_STYLE}
    >
      <Tooltip direction="top" offset={[0, -7]} opacity={1}>
        {shelter.name}
      </Tooltip>

      <Popup>
        <strong>{shelter.name}</strong>
        <br />
        Prototype shelter
        <br />
        {shelter.description}
      </Popup>
    </CircleMarker>
  );
}

<<<<<<< HEAD
export default function StudyAreaMap({ risk, telemetry, stale = false }) {
  const [online, setOnline] = useState(() => navigator.onLine);
  const [mode, setMode] = useState("overview");
  const impact = computeImpact(risk, telemetry);
=======
export default function StudyAreaMap() {
  const [online, setOnline] = useState(() => navigator.onLine);
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

  useEffect(() => {
    function handleOnline() {
      setOnline(true);
    }

    function handleOffline() {
      setOnline(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <section className="panel study-map-shell" aria-labelledby="study-area-map-title">
      <div className="panel-header">
        <div>
          <p id="study-area-map-title" className="section-label">
            Study area map
          </p>
          <p className="mt-1 text-xs normal-case tracking-normal text-slate-500">
            Prototype affected area and shelters are demonstration geography only -
            not a real flood boundary or official shelter data.
          </p>
        </div>
<<<<<<< HEAD

        <div className="flex flex-wrap items-center gap-2">
          <div className="map-toggle" role="group" aria-label="Map view">
            <button
              type="button"
              aria-pressed={mode === "overview"}
              onClick={() => setMode("overview")}
            >
              Overview
            </button>
            <button
              type="button"
              aria-pressed={mode === "impact"}
              onClick={() => setMode("impact")}
              disabled={!impact}
            >
              Zoom to impact
            </button>
          </div>
          <span className="status-label text-slate-300">
            {online ? "ONLINE MAP" : "OFFLINE : CACHED TILES IF AVAILABLE"}
          </span>
        </div>
      </div>

      <div className="panel-body">
        <div className="impact-strip" aria-live="polite">
          {impact ? (
            <>
              <span>
                <span
                  className="impact-dot"
                  style={{ background: impact.color }}
                />
                <strong>
                  Predicted impact: {impact.label}
                  {stale ? " (LAST KNOWN : NOT LIVE)" : ""}
                </strong>
              </span>
              <span>
                Outer range ≈ <strong>{impact.outerKm.toFixed(1)} km</strong>
              </span>
              <span>
                Core zone ≈ <strong>{impact.innerKm.toFixed(1)} km</strong>
              </span>
              {impact.riverLevel != null && (
                <span>
                  River level <strong>{impact.riverLevel.toFixed(2)} m</strong>
                </span>
              )}
            </>
          ) : risk?.risk_level === "GREEN" ? (
            <>
              <span>
                <span
                  className="impact-dot"
                  style={{ background: "#34d399" }}
                />
                <strong>No significant impact predicted at the current risk level.</strong>
              </span>
            </>
          ) : (
            <strong>Impact estimate unavailable without a backend risk assessment.</strong>
          )}
          <span className="impact-note">
            Demonstration estimate scaled from the simulated river level : not a
            hydrodynamic flood model.
          </span>
        </div>

=======
        <span className="status-label text-slate-300">
          {online ? "ONLINE MAP" : "OFFLINE — CACHED TILES IF AVAILABLE"}
        </span>
      </div>

      <div className="panel-body">
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        <div className="study-map-frame">
          <MapContainer
            className="study-area-map"
            bounds={STUDY_BOUNDS}
            boundsOptions={{ padding: [40, 40], maxZoom: 10 }}
            scrollWheelZoom
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={19}
            />

<<<<<<< HEAD
            <MapView mode={mode} outerKm={impact?.outerKm ?? null} />

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
            <Polygon
              positions={PROTOTYPE_AFFECTED_AREA.positions}
              pathOptions={AFFECTED_AREA_STYLE}
            >
              <Tooltip sticky opacity={1}>
                PROTOTYPE AFFECTED AREA
              </Tooltip>

              <Popup>
                <strong>{PROTOTYPE_AFFECTED_AREA.label}</strong>
                <br />
                Demonstration geometry only - not a real flood boundary.
              </Popup>
            </Polygon>

<<<<<<< HEAD
            {impact && (
              <>
                <Circle
                  center={toPosition(STUDY_LOCATIONS.downstream)}
                  radius={impact.outerKm * 1000}
                  pathOptions={{
                    color: impact.color,
                    weight: 2,
                    dashArray: "6 8",
                    fillColor: impact.color,
                    fillOpacity: 0.12,
                  }}
                >
                  <Tooltip sticky opacity={1}>
                    Predicted impact range ≈ {impact.outerKm.toFixed(1)} km
                  </Tooltip>
                </Circle>

                <Circle
                  center={toPosition(STUDY_LOCATIONS.downstream)}
                  radius={impact.innerKm * 1000}
                  pathOptions={{
                    color: impact.color,
                    weight: 1.5,
                    fillColor: impact.color,
                    fillOpacity: 0.26,
                  }}
                >
                  <Tooltip sticky opacity={1}>
                    Core impact zone ≈ {impact.innerKm.toFixed(1)} km
                  </Tooltip>
                </Circle>
              </>
            )}

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
            <ReferencePoint
              location={STUDY_LOCATIONS.downstream}
              style={DOWNSTREAM_STYLE}
              tooltipClassName="study-map-tooltip study-map-tooltip-downstream"
            />

            <ReferencePoint
              location={STUDY_LOCATIONS.upstream}
              style={UPSTREAM_STYLE}
              tooltipClassName="study-map-tooltip study-map-tooltip-upstream"
            />

            {PROTOTYPE_SHELTERS.map((shelter) => (
              <PrototypeShelter key={shelter.id} shelter={shelter} />
            ))}
          </MapContainer>
        </div>

        <div
<<<<<<< HEAD
          className="study-map-legend mt-3 grid gap-2 text-xs text-slate-400 sm:grid-cols-2 xl:grid-cols-5"
=======
          className="study-map-legend mt-3 grid gap-2 text-xs text-slate-400 sm:grid-cols-2 xl:grid-cols-4"
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
          aria-label="Map legend"
        >
          <div className="study-map-reference">
            <span
              className="study-map-reference-dot study-map-reference-dot-downstream"
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-200">Sonari / Charaideo</strong>
              <br />
              Downstream study area
            </span>
          </div>

          <div className="study-map-reference">
            <span
<<<<<<< HEAD
              className="study-map-reference-dot"
              style={{
                borderColor: impact?.color ?? "#34d399",
                background: "transparent",
                borderStyle: "dashed",
              }}
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-200">Predicted impact range</strong>
              <br />
              Grows with simulated severity
            </span>
          </div>

          <div className="study-map-reference">
            <span
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
              className="study-map-reference-dot study-map-reference-dot-upstream"
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-200">Mokokchung</strong>
              <br />
              Upstream weather reference
            </span>
          </div>

          <div className="study-map-reference">
            <span
              className="study-map-area-swatch"
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-200">Prototype affected area</strong>
              <br />
              Demonstration geometry
            </span>
          </div>

          <div className="study-map-reference">
            <span
              className="study-map-reference-dot study-map-reference-dot-shelter"
              aria-hidden="true"
            />
            <span>
              <strong className="text-slate-200">Prototype shelter</strong>
              <br />
              Demonstration location
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}