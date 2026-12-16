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
        </div>
      </section>
    );
  }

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
                {formatTimestamp(assessmentTimestamp)}
              </span>
            </div>
          </div>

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
