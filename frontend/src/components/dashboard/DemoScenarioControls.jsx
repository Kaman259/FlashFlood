<<<<<<< HEAD
const FACTOR_CONTROLS = [
  {
    key: "rain_mm_h",
    label: "Upstream rainfall (Mokokchung)",
    unit: "mm/h",
    min: 0,
    max: 80,
  },
  {
    key: "soil_saturation_percent",
    label: "Soil saturation",
    unit: "%",
    min: 0,
    max: 100,
  },
  {
    key: "dam_release_percent",
    label: "Dam / reservoir release",
    unit: "%",
    min: 0,
    max: 100,
  },
];

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
const SCENARIOS = [
  { value: "normal", label: "NORMAL" },
  { value: "watch", label: "WATCH" },
  { value: "moderate-surge", label: "MODERATE SURGE" },
  { value: "critical-surge", label: "CRITICAL SURGE" },
];

<<<<<<< HEAD
function humanizeScenario(value) {
  if (!value) return "RISK UNAVAILABLE";
  return String(value).toUpperCase();
}

export default function DemoScenarioControls({
  factors,
  telemetry,
  risk,
  loading,
  onFactorsChange,
  onScenarioChange,
=======
export default function DemoScenarioControls({
  selectedScenario,
  loading,
  onChange,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
}) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="section-label">Demonstration controls</p>
          <h2 className="mt-1 text-base font-bold text-slate-100">
<<<<<<< HEAD
            Simulated flood drivers
=======
            Simulated river scenario
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
          </h2>
        </div>
        <span className="status-label border-amber-500/50 text-amber-200">
          SIMULATION ONLY
        </span>
      </div>

      <div className="panel-body">
        <p className="max-w-4xl text-sm leading-6 text-slate-400">
<<<<<<< HEAD
          Adjust the simulated rainfall, soil saturation, and reservoir release.
          The backend computes continuous river telemetry from these factors;
          this demonstration model is not calibrated hydrology.
        </p>

        <div className="mt-4 space-y-4">
          {FACTOR_CONTROLS.map((control) => {
            const value = factors[control.key];

            return (
              <label
                key={control.key}
                className="block"
                htmlFor={`telemetry-${control.key}`}
              >
                <span className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-slate-200">
                  <span>{control.label}</span>
                  <strong className="text-sky-200">
                    {value} {control.unit}
                  </strong>
                </span>
                <input
                  id={`telemetry-${control.key}`}
                  type="range"
                  min={control.min}
                  max={control.max}
                  step="1"
                  value={value}
                  style={{
                    "--fill": `${
                      ((value - control.min) /
                        (control.max - control.min)) *
                      100
                    }%`,
                  }}
                  disabled={loading}
                  onChange={(event) =>
                    onFactorsChange({
                      ...factors,
                      [control.key]: Number(event.target.value),
                    })
                  }
                  className="mt-2 w-full cursor-pointer accent-sky-400 disabled:cursor-not-allowed"
                />
              </label>
            );
          })}
        </div>

        <div
          className="mt-4 border-l-2 border-sky-500 bg-sky-950/20 px-3 py-3"
          aria-live="polite"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-sky-200">
            Computed telemetry
          </p>
          <p className="mt-1 text-sm font-bold text-slate-100">
            {telemetry
              ? `River ${telemetry.river_level_m.toFixed(2)} m · ${
                  telemetry.river_change_m_per_hour >= 0 ? "+" : ""
                }${telemetry.river_change_m_per_hour.toFixed(2)} m/h · ${
                  telemetry.upstream_discharge_m3_per_s.toFixed(1)
                } m³/s`
              : "Telemetry unavailable"}
            {telemetry && ` → ${humanizeScenario(risk?.risk_level)}`}
          </p>
          {telemetry?.stress_index != null && (
            <p className="mt-1 text-xs text-slate-400">
              Stress index: {(telemetry.stress_index * 100).toFixed(1)}%
            </p>
          )}
        </div>

        <div
          className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
          role="group"
          aria-label="Telemetry factor presets"
        >
          {SCENARIOS.map((scenario) => {
            const active = telemetry?.scenario === scenario.value;
=======
          Select a river telemetry scenario. Weather remains unchanged and the
          dashboard requests a fresh result from the backend risk engine.
        </p>

        <div
          className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
          role="group"
          aria-label="Telemetry demonstration scenario"
        >
          {SCENARIOS.map((scenario) => {
            const active = selectedScenario === scenario.value;
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

            return (
              <button
                key={scenario.value}
                type="button"
<<<<<<< HEAD
                onClick={() => onScenarioChange(scenario.value)}
                disabled={loading}
=======
                disabled={loading}
                onClick={() => onChange(scenario.value)}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
                aria-pressed={active}
                className={`demo-button ${active ? "demo-button-active" : ""}`}
              >
                <span className="demo-button-state">
<<<<<<< HEAD
                  {active ? "ACTIVE PRESET" : "APPLY PRESET"}
=======
                  {active ? "SELECTED" : "SELECT SCENARIO"}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
                </span>
                <span className="demo-button-label">{scenario.label}</span>
              </button>
            );
          })}
        </div>

        {loading && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-sky-300">
<<<<<<< HEAD
            Updating simulated telemetry and requesting a backend risk result...
=======
            Updating telemetry and requesting a new backend risk assessment...
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
          </p>
        )}
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
