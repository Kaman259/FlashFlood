import { GAUGE_REFERENCE, OBSERVED_GAUGE } from "./gaugeReference.js";

const { scaleMin, scaleMax, warning, danger, station } = GAUGE_REFERENCE;
const span = scaleMax - scaleMin;
const pct = (value) =>
  `${Math.min(100, Math.max(0, ((value - scaleMin) / span) * 100))}%`;

const ZONES = [
  { from: scaleMin, to: warning - 1, color: "#34d399" },
  { from: warning - 1, to: warning, color: "#facc15" },
  { from: warning, to: danger, color: "#fb923c" },
  { from: danger, to: scaleMax, color: "#f87171" },
];

function show(value, suffix = "") {
  return value == null ? "Not provided" : `${value}${suffix}`;
}

export default function GaugeReferenceCard({ telemetry }) {
  const level = Number(telemetry?.river_level_m);
  const hasLevel = Number.isFinite(level);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="section-label">Reference gauge scale</p>
          <h3 className="mt-1 text-base font-bold text-slate-100">{station}</h3>
        </div>
        <span className="status-label border-amber-500/60 text-amber-100">
          REAL THRESHOLDS · SIMULATED LEVEL
        </span>
      </div>

      <div className="panel-body">
        <div className="gauge-bar" aria-hidden="true">
          {ZONES.map((zone) => (
            <span
              key={zone.color}
              style={{
                left: pct(zone.from),
                width: `${((zone.to - zone.from) / span) * 100}%`,
                background: zone.color,
              }}
            />
          ))}
          {hasLevel && <i className="gauge-marker" style={{ left: pct(level) }} />}
        </div>

        <div className="gauge-labels">
          <span>{scaleMin} m</span>
          <span>Warning {warning.toFixed(2)} m</span>
          <span>Danger {danger.toFixed(2)} m</span>
          <span>{scaleMax} m</span>
        </div>

        <p className="mt-3 text-sm text-slate-300">
          Simulated level now:{" "}
          <strong className="text-white">
            {hasLevel ? `${level.toFixed(2)} m` : "Not available"}
          </strong>
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Warning and danger levels are the published CWC values for this gauge. The
          water level itself is simulated from rainfall, soil saturation and dam release.
        </p>

        <h4 className="section-label mt-6">Observed reading from the river department</h4>
        <dl className="data-grid mt-3 sm:grid-cols-2 xl:grid-cols-3">
          <div className="data-cell">
            <dt className="data-label">River</dt>
            <dd className="data-value text-sm">{OBSERVED_GAUGE.river}</dd>
          </div>
          <div className="data-cell">
            <dt className="data-label">Observed level</dt>
            <dd className="data-value">{OBSERVED_GAUGE.levelM.toFixed(2)} m</dd>
          </div>
          <div className="data-cell">
            <dt className="data-label">Warning level note</dt>
            <dd className="data-value text-sm">{OBSERVED_GAUGE.warningNote}</dd>
          </div>
          <div className="data-cell">
            <dt className="data-label">Station</dt>
            <dd className="data-value text-sm">{show(OBSERVED_GAUGE.stationName)}</dd>
          </div>
          <div className="data-cell">
            <dt className="data-label">Reading date</dt>
            <dd className="data-value text-sm">{show(OBSERVED_GAUGE.readingDate)}</dd>
          </div>
          <div className="data-cell">
            <dt className="data-label">Source</dt>
            <dd className="data-value text-sm">{OBSERVED_GAUGE.receivedFrom}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs leading-5 text-slate-400">
          Single manually collected reading, not a live feed. It is a different gauge and
          datum from the scale above, so the two numbers must not be compared. It does
          not affect the risk result.
        </p>
      </div>
    </section>
  );
}
