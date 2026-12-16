<<<<<<< HEAD
const LEVELS = {
  GREEN: {
    name: "NORMAL",
    dot: "#34d399",
    lines: ["All clear,", "conditions normal"],
  },
  YELLOW: {
    name: "WATCH",
    dot: "#facc15",
    lines: ["Water rising,", "stay alert"],
  },
  ORANGE: {
    name: "WARNING",
    dot: "#fb923c",
    lines: ["Flood warning,", "prepare to move"],
  },
  RED: {
    name: "DANGER",
    dot: "#f87171",
    lines: ["Flood danger,", "move to safety"],
=======
import WarningReasons from "./WarningReasons.jsx";

const RISK_STYLES = {
  GREEN: {
    descriptor: "NORMAL",
    border: "border-l-emerald-400",
    text: "text-emerald-300",
    label: "border-emerald-500/60 bg-emerald-950/40 text-emerald-200",
  },
  YELLOW: {
    descriptor: "WATCH",
    border: "border-l-yellow-300",
    text: "text-yellow-200",
    label: "border-yellow-400/60 bg-yellow-950/35 text-yellow-100",
  },
  ORANGE: {
    descriptor: "WARNING",
    border: "border-l-orange-400",
    text: "text-orange-300",
    label: "border-orange-500/60 bg-orange-950/35 text-orange-100",
  },
  RED: {
    descriptor: "DANGER",
    border: "border-l-red-500",
    text: "text-red-300",
    label: "border-red-500/60 bg-red-950/40 text-red-100",
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  },
};

function formatTimestamp(value) {
  if (!value) {
    return "DATA UNAVAILABLE";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "DATA UNAVAILABLE";
  }

  return date.toLocaleString([], {
    dateStyle: "medium",
<<<<<<< HEAD
    timeStyle: "short",
  });
}

function formatNumber(value, digits) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return Number(value).toFixed(digits);
}

function buildMetrics(weather, telemetry) {
  const weatherReady =
    weather?.coverage_status === "FULL" && weather?.risk_input_ready === true;

  return [
    {
      key: "live",
      label: "Live rain",
      unit: "mm/h",
      value: weatherReady
        ? formatNumber(
            weather.aggregated_live_rainfall_intensity_mm_per_hour,
            1,
          )
        : null,
    },
    {
      key: "forecast",
      label: "Forecast rain",
      unit: "mm/h",
      value: weatherReady
        ? formatNumber(
            weather.aggregated_forecast_rainfall_intensity_mm_per_hour,
            1,
          )
        : null,
    },
    {
      key: "level",
      label: "River level",
      unit: "m",
      value: formatNumber(telemetry?.river_level_m, 2),
    },
    {
      key: "change",
      label: "River change",
      unit: "m/h",
      value: formatNumber(telemetry?.river_change_m_per_hour, 2),
    },
    {
      key: "discharge",
      label: "Discharge",
      unit: "m³/s",
      value: formatNumber(telemetry?.upstream_discharge_m3_per_s, 0),
    },
  ];
}

function MetricsRow({ metrics }) {
  return (
    <div className="hero-metrics-wrap">
      <svg
        className="hero-wave"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 52 C 110 14, 230 14, 340 44 S 520 86, 600 56 S 800 8, 1000 48" />
      </svg>

      <dl className="hero-metrics">
        {metrics.map((metric) => (
          <div key={metric.key} className="hero-metric">
            <dt>{metric.label}</dt>
            <dd>
              {metric.value ?? "N/A"}
              {metric.value != null && <small>{metric.unit}</small>}
            </dd>
          </div>
        ))}
=======
    timeStyle: "medium",
  });
}

function formatNumber(value, suffix) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "DATA UNAVAILABLE";
  }

  return `${Number(value).toFixed(2)} ${suffix}`;
}

function AssessmentInputs({ weather, telemetry, freshness }) {
  const weatherLastKnown = freshness?.weather?.mode === "LAST_KNOWN";
  const telemetryLastKnown = freshness?.telemetry?.mode === "LAST_KNOWN";
  const weatherReady =
    weather?.coverage_status === "FULL" && weather?.risk_input_ready === true;

  return (
    <div>
      <p className="section-label">Assessment inputs</p>
      <dl className="mt-3 data-grid sm:grid-cols-2 xl:grid-cols-5">
        <div className="data-cell">
          <dt className="data-label">{weatherLastKnown ? "Last-known rainfall" : "Live rainfall"}</dt>
          <dd className="data-value">
            {weatherReady
              ? formatNumber(
                  weather.aggregated_live_rainfall_intensity_mm_per_hour,
                  "mm/hour",
                )
              : "DATA UNAVAILABLE"}
          </dd>
        </div>

        <div className="data-cell">
          <dt className="data-label">{weatherLastKnown ? "Last-known forecast rainfall" : "Forecast rainfall"}</dt>
          <dd className="data-value">
            {weatherReady
              ? formatNumber(
                  weather.aggregated_forecast_rainfall_intensity_mm_per_hour,
                  "mm/hour",
                )
              : "DATA UNAVAILABLE"}
          </dd>
        </div>

        <div className="data-cell">
          <dt className="data-label">{telemetryLastKnown ? "Last-known river level" : "River level"}</dt>
          <dd className="data-value">
            {formatNumber(telemetry?.river_level_m, "m")}
          </dd>
        </div>

        <div className="data-cell">
          <dt className="data-label">{telemetryLastKnown ? "Last-known river change" : "River change"}</dt>
          <dd className="data-value">
            {formatNumber(telemetry?.river_change_m_per_hour, "m/hour")}
          </dd>
        </div>

        <div className="data-cell">
          <dt className="data-label">{telemetryLastKnown ? "Last-known discharge" : "Upstream discharge"}</dt>
          <dd className="data-value">
            {formatNumber(telemetry?.upstream_discharge_m3_per_s, "m3/s")}
          </dd>
        </div>
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
      </dl>
    </div>
  );
}

export default function RiskStatusCard({
  risk,
  weather,
  telemetry,
  assessmentTimestamp,
  loading,
  unavailableReason,
  freshness,
}) {
<<<<<<< HEAD
  const metrics = buildMetrics(weather, telemetry);
  const anyLastKnown =
    freshness?.weather?.mode === "LAST_KNOWN" ||
    freshness?.telemetry?.mode === "LAST_KNOWN";

  if (loading) {
    return (
      <section className="hero" aria-busy="true">
        <div className="hero-top">
          <span className="hero-pill">Current risk</span>
          <span className="hero-badge">LOADING</span>
        </div>
        <h2 className="hero-title">
          Checking
          <br />
          conditions...
        </h2>
        <p className="hero-desc">
          Waiting for weather, telemetry, and backend evaluation.
        </p>
      </section>
    );
  }

  if (!risk || !LEVELS[risk.risk_level]) {
    return (
      <section className="hero" aria-label="Current flood risk">
        <div className="hero-top">
          <span className="hero-pill">Current risk · NO RESULT</span>
          <span className="hero-badge">NO RESULT</span>
        </div>
        <div className="hero-main">
          <h2 className="hero-title">
            Data
            <br />
            unavailable
          </h2>
          <p className="hero-desc">
            {unavailableReason ||
              "The backend has not returned a valid risk assessment."}
          </p>
          <MetricsRow metrics={metrics} />
=======
  if (loading) {
    return (
      <section className="panel" aria-busy="true">
        <div className="panel-header">
          <p className="section-label">Current risk</p>
          <span className="status-label text-slate-300">LOADING</span>
        </div>
        <div className="panel-body">
          <p className="text-sm text-slate-400">
            Waiting for weather, telemetry, and backend evaluation.
          </p>
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        </div>
      </section>
    );
  }

<<<<<<< HEAD
  const level = LEVELS[risk.risk_level];
  const riskLastKnown = freshness?.risk?.mode === "LAST_KNOWN";

  return (
    <section className="hero" aria-label="Current flood risk">
      <div className="hero-top">
        <span className="hero-pill">
          <i
            style={{
              background: level.dot,
              boxShadow: `0 0 10px ${level.dot}`,
            }}
            aria-hidden="true"
          />
          {riskLastKnown ? "Last known" : "Current risk"} · {risk.risk_level} :{" "}
          {level.name}
        </span>
        <span className={`hero-badge ${riskLastKnown ? "hero-badge-warn" : ""}`}>
          {riskLastKnown ? "LAST KNOWN : NOT LIVE" : "BACKEND ASSESSMENT"}
        </span>
      </div>

      <div className="hero-grid">
        <div className="hero-main">
          <h2 className="hero-title">
            {level.lines[0]}
            <br />
            {level.lines[1]}
          </h2>

          <p className="hero-desc">
            {risk.recommended_action ||
              "Follow guidance from local emergency authorities."}
          </p>

          <MetricsRow metrics={metrics} />

          {anyLastKnown && (
            <p className="hero-note">
              Some values above are last known : not live.
            </p>
          )}
        </div>

        <aside className="hero-side">
          <div className="hero-card hero-score">
            <p className="hero-card-label">Risk score</p>
            <p className="hero-score-value">
              {risk.risk_score}
              <span>/ 99</span>
            </p>
            <div className="hero-score-meta">
              <span>Authority: Backend risk engine</span>
              <span>
                {riskLastKnown ? "Captured" : "Assessed"}:{" "}
=======
  if (!risk || !RISK_STYLES[risk.risk_level]) {
    return (
      <section className="panel border-l-4 border-l-slate-500">
        <div className="panel-header">
          <p className="section-label">Current risk</p>
          <span className="status-label text-slate-300">NO RESULT</span>
        </div>
        <div className="panel-body space-y-5">
          <div>
            <p className="text-3xl font-black tracking-tight text-slate-200">
              DATA UNAVAILABLE
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
              {unavailableReason ||
                "The backend has not returned a valid risk assessment."}
            </p>
          </div>

          <AssessmentInputs weather={weather} telemetry={telemetry} freshness={freshness} />
          <WarningReasons risk={null} unavailableReason={unavailableReason} />
        </div>
      </section>
    );
  }

  const style = RISK_STYLES[risk.risk_level];
  const riskLastKnown = freshness?.risk?.mode === "LAST_KNOWN";

  return (
    <section className={`panel border-l-4 ${style.border}`}>
      <div className="panel-header">
        <p className="section-label">
          {riskLastKnown ? "Last-known risk" : "Current risk"}
        </p>
        <span
          className={`status-label ${
            riskLastKnown
              ? "border-amber-500/60 text-amber-100"
              : style.label
          }`}
        >
          {riskLastKnown ? "LAST KNOWN — NOT LIVE" : "BACKEND ASSESSMENT"}
        </span>
      </div>

      <div className="panel-body space-y-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className={`text-4xl font-black tracking-[-0.035em] ${style.text}`}>
              {risk.risk_level} - {style.descriptor}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
              <span>
                {riskLastKnown
                  ? "Display only: cached backend assessment"
                  : "Authority: Backend risk engine"}
              </span>
              <span>
                {riskLastKnown ? "Captured: " : "Assessment received: "}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
                {formatTimestamp(assessmentTimestamp)}
              </span>
            </div>
          </div>

<<<<<<< HEAD
          <p className="hero-card-label hero-side-title">Why this warning</p>
          <ol className="hero-reasons">
            {risk.reasons.length > 0 ? (
              risk.reasons.map((reason, index) => (
                <li
                  key={`${reason}-${index}`}
                  className="hero-card hero-reason"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{reason}</p>
                </li>
              ))
            ) : (
              <li className="hero-card hero-reason">
                <p>No warning reasons were returned.</p>
              </li>
            )}
          </ol>
        </aside>
      </div>
    </section>
  );
}
=======
          <div className="border-l border-slate-700 pl-5 lg:min-w-40">
            <p className="data-label">Risk score</p>
            <p className="mt-1 text-3xl font-black text-white">
              {risk.risk_score}
              <span className="ml-1 text-sm font-semibold text-slate-500">
                / 99
              </span>
            </p>
          </div>
        </div>

        <AssessmentInputs weather={weather} telemetry={telemetry} freshness={freshness} />
        <WarningReasons risk={risk} unavailableReason={unavailableReason} />
      </div>
    </section>
  );
}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
