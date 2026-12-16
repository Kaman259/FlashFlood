import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  loadLastKnown,
  saveLastKnown,
} from "../services/offlineStore.js";

import {
  evaluateRisk,
  fetchHealth,
  fetchLatestTelemetry,
  fetchWeatherSnapshot,
  getApiErrorMessage,
  selectTelemetryScenario,
<<<<<<< HEAD
  simulateTelemetryFactors,
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
} from "../services/api.js";

const DEFAULT_REFRESH_INTERVAL_MS = 60000;
const MIN_REFRESH_INTERVAL_MS = 15000;
<<<<<<< HEAD
const FACTOR_DEBOUNCE_MS = 300;
const DEFAULT_FACTORS = {
  rain_mm_h: 0,
  soil_saturation_percent: 20,
  dam_release_percent: 0,
};
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
const VALID_RISK_LEVELS = new Set(["GREEN", "YELLOW", "ORANGE", "RED"]);
const VALID_COVERAGE = new Set(["FULL", "PARTIAL", "UNAVAILABLE"]);

function readRefreshInterval() {
  const configured = Number(import.meta.env.VITE_REFRESH_INTERVAL_MS);

  if (
    Number.isFinite(configured) &&
    configured >= MIN_REFRESH_INTERVAL_MS
  ) {
    return configured;
  }

  return DEFAULT_REFRESH_INTERVAL_MS;
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

<<<<<<< HEAD
function factorsFromTelemetry(telemetry) {
  return {
    rain_mm_h: isFiniteNumber(telemetry?.rain_mm_h)
      ? telemetry.rain_mm_h
      : DEFAULT_FACTORS.rain_mm_h,
    soil_saturation_percent: isFiniteNumber(
      telemetry?.soil_saturation_percent,
    )
      ? telemetry.soil_saturation_percent
      : DEFAULT_FACTORS.soil_saturation_percent,
    dam_release_percent: isFiniteNumber(telemetry?.dam_release_percent)
      ? telemetry.dam_release_percent
      : DEFAULT_FACTORS.dam_release_percent,
  };
}

function isValidTelemetry(telemetry) {
  const factors = [
    ["rain_mm_h", 0, 80],
    ["soil_saturation_percent", 0, 100],
    ["dam_release_percent", 0, 100],
  ];

=======
function isValidTelemetry(telemetry) {
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  return Boolean(
    telemetry &&
      isFiniteNumber(telemetry.river_level_m) &&
      telemetry.river_level_m >= 0 &&
      isFiniteNumber(telemetry.river_change_m_per_hour) &&
      isFiniteNumber(telemetry.upstream_discharge_m3_per_s) &&
      telemetry.upstream_discharge_m3_per_s >= 0 &&
      typeof telemetry.station_id === "string" &&
      telemetry.station_id.length > 0 &&
<<<<<<< HEAD
      telemetry.station_id.length <= 100 &&
      factors.every(
        ([key, minimum, maximum]) =>
          telemetry[key] == null ||
          (isFiniteNumber(telemetry[key]) &&
            telemetry[key] >= minimum &&
            telemetry[key] <= maximum),
      ) &&
      (telemetry.stress_index == null ||
        (isFiniteNumber(telemetry.stress_index) &&
          telemetry.stress_index >= 0 &&
          telemetry.stress_index <= 1)),
=======
      telemetry.station_id.length <= 100,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  );
}

function isValidWeatherSnapshot(weather) {
  if (!weather || !VALID_COVERAGE.has(weather.coverage_status)) {
    return false;
  }

  if (weather.coverage_status !== "FULL") {
    return true;
  }

  return Boolean(
    weather.risk_input_ready === true &&
      isFiniteNumber(
        weather.aggregated_live_rainfall_intensity_mm_per_hour,
      ) &&
      weather.aggregated_live_rainfall_intensity_mm_per_hour >= 0 &&
      isFiniteNumber(
        weather.aggregated_forecast_rainfall_intensity_mm_per_hour,
      ) &&
      weather.aggregated_forecast_rainfall_intensity_mm_per_hour >= 0,
  );
}

function isValidRiskResponse(risk) {
  return Boolean(
    risk &&
      VALID_RISK_LEVELS.has(risk.risk_level) &&
      Number.isInteger(risk.risk_score) &&
      risk.risk_score >= 0 &&
      risk.risk_score <= 100 &&
      Array.isArray(risk.reasons) &&
      risk.reasons.every((reason) => typeof reason === "string") &&
      typeof risk.recommended_action === "string",
  );
}

function formatSavedAt(savedAt) {
  const capturedAt = new Date(savedAt);

  if (Number.isNaN(capturedAt.getTime())) {
    return null;
  }

  return capturedAt.toLocaleString();
}

async function saveValidatedLastKnown(key, data) {
  try {
    await saveLastKnown(key, data);
  } catch {
    // Offline persistence is best-effort and must never break live operation.
  }
}

async function loadValidatedLastKnown(key, validator) {
  try {
    const cached = await loadLastKnown(key);

    if (
      !cached ||
      !validator(cached.data) ||
      !formatSavedAt(cached.savedAt)
    ) {
      return null;
    }

    return cached;
  } catch {
    return null;
  }
}

function lastKnownStatus(label, savedAt) {
<<<<<<< HEAD
  return `LIVE ${label} UNAVAILABLE. LAST KNOWN : NOT LIVE. Captured: ${formatSavedAt(
=======
  return `LIVE ${label} UNAVAILABLE. LAST KNOWN — NOT LIVE. Captured: ${formatSavedAt(
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
    savedAt,
  )}.`;
}

function canEvaluateRisk(weather, telemetry) {
  return Boolean(
    isValidTelemetry(telemetry) &&
      isValidWeatherSnapshot(weather) &&
      weather.coverage_status === "FULL" &&
      weather.risk_input_ready === true,
  );
}

function buildRiskRequest(weather, telemetry) {
  if (!canEvaluateRisk(weather, telemetry)) {
    return null;
  }

  return {
    live_rainfall_intensity_mm_per_hour:
      weather.aggregated_live_rainfall_intensity_mm_per_hour,
    forecast_rainfall_intensity_mm_per_hour:
      weather.aggregated_forecast_rainfall_intensity_mm_per_hour,
    river_level_m: telemetry.river_level_m,
    river_change_m_per_hour: telemetry.river_change_m_per_hour,
    upstream_discharge_m3_per_s: telemetry.upstream_discharge_m3_per_s,
    station_id: telemetry.station_id,
  };
}

function getRiskUnavailableReason(weather, telemetry, riskError) {
  if (riskError) {
    return riskError;
  }

  if (!telemetry) {
    return "Telemetry is unavailable, so risk cannot be evaluated.";
  }

  if (!isValidTelemetry(telemetry)) {
    return "Telemetry data is invalid, so risk evaluation is paused.";
  }

  if (!weather) {
    return "Weather data is unavailable, so risk cannot be evaluated.";
  }

  if (!isValidWeatherSnapshot(weather)) {
    return "Weather data is invalid, so risk evaluation is paused.";
  }

  if (
    weather.coverage_status !== "FULL" ||
    weather.risk_input_ready !== true
  ) {
    return "Full weather coverage is required before the backend risk engine can evaluate risk.";
  }

  return null;
}

export function useCommandCenterData() {
  const [weather, setWeather] = useState(null);
  const [telemetry, setTelemetry] = useState(null);
  const [risk, setRisk] = useState(null);

  const [browserOnline, setBrowserOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );
  const [backendStatus, setBackendStatus] = useState("CHECKING");
  const [initialLoading, setInitialLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [scenarioLoading, setScenarioLoading] = useState(false);
<<<<<<< HEAD
  const [factors, setFactors] = useState(DEFAULT_FACTORS);
=======
  const [selectedScenario, setSelectedScenario] = useState("normal");
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  const [lastUpdated, setLastUpdated] = useState(null);
  const [riskAssessedAt, setRiskAssessedAt] = useState(null);

  const [errors, setErrors] = useState({
    weather: null,
    telemetry: null,
    risk: null,
  });

  const [freshness, setFreshness] = useState({
    weather: { mode: "UNAVAILABLE", savedAt: null },
    telemetry: { mode: "UNAVAILABLE", savedAt: null },
    risk: { mode: "UNAVAILABLE", savedAt: null },
  });

  const setFreshnessEntry = useCallback((key, mode, savedAt = null) => {
    setFreshness((current) => ({
      ...current,
      [key]: { mode, savedAt },
    }));
  }, []);

  const operatingMode = useMemo(() => {
    if (!browserOnline) {
      return "OFFLINE";
    }

    if (backendStatus === "CHECKING") {
      return "CHECKING";
    }

    const allRequiredDataLive =
      freshness.weather.mode === "LIVE" &&
      freshness.telemetry.mode === "LIVE" &&
      freshness.risk.mode === "LIVE";

    if (backendStatus === "ONLINE" && allRequiredDataLive) {
      return "FULL_ONLINE";
    }

    return "DEGRADED";
  }, [browserOnline, backendStatus, freshness]);

  const refreshIntervalMs = useMemo(readRefreshInterval, []);
  const refreshInFlight = useRef(false);
  const weatherLiveRef = useRef(false);
  const telemetryLiveRef = useRef(false);
<<<<<<< HEAD
  const telemetryMutationRevision = useRef(0);
  const telemetryMutationTimer = useRef(null);
  const telemetryMutationQueue = useRef(Promise.resolve());
  const pendingTelemetryMutations = useRef(0);
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

  const loadCachedRiskForDisplay = useCallback(async (fallbackMessage) => {
    const cached = await loadValidatedLastKnown(
      "risk",
      isValidRiskResponse,
    );

    if (cached) {
      setRisk(cached.data);
      setRiskAssessedAt(new Date(cached.savedAt));
      setFreshnessEntry("risk", "LAST_KNOWN", cached.savedAt);
      setErrors((current) => ({
        ...current,
        risk: lastKnownStatus("RISK ASSESSMENT", cached.savedAt),
      }));
      return cached.data;
    }

    setRisk(null);
    setRiskAssessedAt(null);
    setFreshnessEntry("risk", "UNAVAILABLE");
    setErrors((current) => ({
      ...current,
      risk: fallbackMessage,
    }));
    return null;
  }, [setFreshnessEntry]);

  const evaluateWithData = useCallback(
    async (nextWeather, nextTelemetry) => {
      const payload = buildRiskRequest(nextWeather, nextTelemetry);

      if (!payload) {
        return loadCachedRiskForDisplay(
          "Current live inputs are insufficient for a new risk assessment.",
        );
      }

      try {
        const result = await evaluateRisk(payload);

        if (!isValidRiskResponse(result)) {
          return loadCachedRiskForDisplay(
            "The backend returned an invalid risk response.",
          );
        }

        const assessedAt = new Date();

        setRisk(result);
        setRiskAssessedAt(assessedAt);
        setFreshnessEntry("risk", "LIVE");
        setErrors((current) => ({ ...current, risk: null }));

        await saveValidatedLastKnown("risk", result);

        return result;
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          "Risk evaluation failed.",
        );

        return loadCachedRiskForDisplay(message);
      }
    },
    [loadCachedRiskForDisplay, setFreshnessEntry],
  );

  const refresh = useCallback(
    async ({ initial = false } = {}) => {
      if (refreshInFlight.current) {
        return;
      }

      refreshInFlight.current = true;
<<<<<<< HEAD
      const mutationRevisionAtStart = telemetryMutationRevision.current;
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

      if (initial) {
        setInitialLoading(true);
      } else {
        setRefreshing(true);
      }

      try {
        const [healthResult, weatherResult, telemetryResult] =
          await Promise.allSettled([
            fetchHealth(),
            fetchWeatherSnapshot(),
            fetchLatestTelemetry(),
          ]);

        let nextWeather = null;
        let nextTelemetry = null;

        setBackendStatus(
          healthResult.status === "fulfilled" ? "ONLINE" : "OFFLINE",
        );

        if (
          weatherResult.status === "fulfilled" &&
          isValidWeatherSnapshot(weatherResult.value)
        ) {
          nextWeather = weatherResult.value;
          weatherLiveRef.current = true;
          setFreshnessEntry("weather", "LIVE");

          setWeather(nextWeather);
          setErrors((current) => ({ ...current, weather: null }));

          await saveValidatedLastKnown("weather", nextWeather);
        } else {
          weatherLiveRef.current = false;

          const cachedWeather = await loadValidatedLastKnown(
            "weather",
            isValidWeatherSnapshot,
          );

          if (cachedWeather) {
            setWeather(cachedWeather.data);
            setFreshnessEntry(
              "weather",
              "LAST_KNOWN",
              cachedWeather.savedAt,
            );
            setErrors((current) => ({
              ...current,
              weather: lastKnownStatus(
                "WEATHER",
                cachedWeather.savedAt,
              ),
            }));
          } else {
            setWeather(null);
            setFreshnessEntry("weather", "UNAVAILABLE");
            setErrors((current) => ({
              ...current,
              weather:
                weatherResult.status === "fulfilled"
                  ? "The backend returned invalid weather data."
                  : getApiErrorMessage(
                      weatherResult.reason,
                      "Weather request failed.",
                    ),
            }));
          }
        }

        if (
          telemetryResult.status === "fulfilled" &&
          isValidTelemetry(telemetryResult.value)
        ) {
          nextTelemetry = telemetryResult.value;
          telemetryLiveRef.current = true;
          setFreshnessEntry("telemetry", "LIVE");

          setTelemetry(nextTelemetry);
<<<<<<< HEAD
          if (
            telemetryMutationRevision.current === mutationRevisionAtStart &&
            telemetryMutationTimer.current === null &&
            pendingTelemetryMutations.current === 0
          ) {
            setFactors(factorsFromTelemetry(nextTelemetry));
          }
=======
          setSelectedScenario(nextTelemetry.scenario ?? "normal");
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
          setErrors((current) => ({ ...current, telemetry: null }));

          await saveValidatedLastKnown(
            "telemetry",
            nextTelemetry,
          );
        } else {
          telemetryLiveRef.current = false;

          const cachedTelemetry = await loadValidatedLastKnown(
            "telemetry",
            isValidTelemetry,
          );

          if (cachedTelemetry) {
            setTelemetry(cachedTelemetry.data);
            setFreshnessEntry(
              "telemetry",
              "LAST_KNOWN",
              cachedTelemetry.savedAt,
            );

<<<<<<< HEAD
            if (
              telemetryMutationRevision.current === mutationRevisionAtStart &&
              telemetryMutationTimer.current === null &&
              pendingTelemetryMutations.current === 0
            ) {
              setFactors(factorsFromTelemetry(cachedTelemetry.data));
=======
            if (cachedTelemetry.data.scenario) {
              setSelectedScenario(cachedTelemetry.data.scenario);
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
            }

            setErrors((current) => ({
              ...current,
              telemetry: lastKnownStatus(
                "TELEMETRY",
                cachedTelemetry.savedAt,
              ),
            }));
          } else {
            setTelemetry(null);
            setFreshnessEntry("telemetry", "UNAVAILABLE");
            setErrors((current) => ({
              ...current,
              telemetry:
                telemetryResult.status === "fulfilled"
                  ? "The backend returned invalid telemetry data."
                  : getApiErrorMessage(
                      telemetryResult.reason,
                      "Telemetry request failed.",
                    ),
            }));
          }
        }

        // Only current successful API responses are eligible to create a new
        // authoritative risk assessment. Cached weather/telemetry are display-only.
<<<<<<< HEAD
        if (
          telemetryMutationRevision.current === mutationRevisionAtStart &&
          telemetryMutationTimer.current === null &&
          pendingTelemetryMutations.current === 0
        ) {
          await evaluateWithData(nextWeather, nextTelemetry);
        }
=======
        await evaluateWithData(nextWeather, nextTelemetry);
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        setLastUpdated(new Date());
      } finally {
        refreshInFlight.current = false;
        setInitialLoading(false);
        setRefreshing(false);
      }
    },
    [evaluateWithData, setFreshnessEntry],
  );

<<<<<<< HEAD
  const applyTelemetryMutation = useCallback(
    async (request, revision, fallbackMessage) => {
      pendingTelemetryMutations.current += 1;
      setScenarioLoading(true);

      const runMutation = async () => {
        try {
          const nextTelemetry = await request();

          if (!isValidTelemetry(nextTelemetry)) {
            throw new Error("INVALID_TELEMETRY_RESPONSE");
          }

          if (revision !== telemetryMutationRevision.current) {
            return;
          }

          telemetryLiveRef.current = true;
          setTelemetry(nextTelemetry);
          setFactors(factorsFromTelemetry(nextTelemetry));
          setFreshnessEntry("telemetry", "LIVE");
          setErrors((current) => ({
            ...current,
            telemetry: null,
          }));

          await saveValidatedLastKnown("telemetry", nextTelemetry);
          await evaluateWithData(
            weatherLiveRef.current ? weather : null,
            nextTelemetry,
          );
          setLastUpdated(new Date());
        } catch (error) {
          if (revision === telemetryMutationRevision.current) {
            setErrors((current) => ({
              ...current,
              telemetry:
                error?.message === "INVALID_TELEMETRY_RESPONSE"
                  ? "The backend returned invalid telemetry data."
                  : getApiErrorMessage(error, fallbackMessage),
            }));
          }
        } finally {
          pendingTelemetryMutations.current -= 1;
          if (pendingTelemetryMutations.current === 0) {
            setScenarioLoading(false);
          }
        }
      };
      const mutation = telemetryMutationQueue.current.then(
        runMutation,
        runMutation,
      );

      telemetryMutationQueue.current = mutation.then(
        () => undefined,
        () => undefined,
      );
      return mutation;
    },
    [
      evaluateWithData,
=======
  const changeScenario = useCallback(
    async (scenario) => {
      const previousScenario = telemetry?.scenario ?? selectedScenario;

      setScenarioLoading(true);

      try {
        const nextTelemetry = await selectTelemetryScenario(scenario);

        if (!isValidTelemetry(nextTelemetry)) {
          throw new Error("INVALID_TELEMETRY_RESPONSE");
        }

        telemetryLiveRef.current = true;
        setFreshnessEntry("telemetry", "LIVE");

        setTelemetry(nextTelemetry);
        setSelectedScenario(nextTelemetry.scenario ?? scenario);
        setErrors((current) => ({ ...current, telemetry: null }));

        await saveValidatedLastKnown(
          "telemetry",
          nextTelemetry,
        );

        await evaluateWithData(
          weatherLiveRef.current ? weather : null,
          nextTelemetry,
        );
        setLastUpdated(new Date());
      } catch (error) {
        setSelectedScenario(previousScenario);
        setErrors((current) => ({
          ...current,
          telemetry:
            error?.message === "INVALID_TELEMETRY_RESPONSE"
              ? "The backend returned invalid telemetry data."
              : getApiErrorMessage(
                  error,
                  "Could not change the telemetry demo scenario.",
                ),
        }));
      } finally {
        setScenarioLoading(false);
      }
    },
    [
      evaluateWithData,
      selectedScenario,
      telemetry?.scenario,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
      weather,
      setFreshnessEntry,
    ],
  );

<<<<<<< HEAD
  const changeScenario = useCallback((scenario) => {
    if (telemetryMutationTimer.current !== null) {
      window.clearTimeout(telemetryMutationTimer.current);
      telemetryMutationTimer.current = null;
    }

    const revision = telemetryMutationRevision.current + 1;
    telemetryMutationRevision.current = revision;
    applyTelemetryMutation(
      () => selectTelemetryScenario(scenario),
      revision,
      "Could not change the telemetry demo scenario.",
    );
  }, [applyTelemetryMutation]);

  const changeFactors = useCallback((nextFactors) => {
    setFactors(nextFactors);
    if (telemetryMutationTimer.current !== null) {
      window.clearTimeout(telemetryMutationTimer.current);
    }

    const revision = telemetryMutationRevision.current + 1;
    telemetryMutationRevision.current = revision;
    telemetryMutationTimer.current = window.setTimeout(() => {
      telemetryMutationTimer.current = null;
      applyTelemetryMutation(
        () => simulateTelemetryFactors(nextFactors),
        revision,
        "Could not update the simulated flood factors.",
      );
    }, FACTOR_DEBOUNCE_MS);
  }, [applyTelemetryMutation]);

  const clearTelemetryMutationTimer = useCallback(() => {
    if (telemetryMutationTimer.current !== null) {
      window.clearTimeout(telemetryMutationTimer.current);
      telemetryMutationTimer.current = null;
    }
  }, []);

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  useEffect(() => {
    const handleOnline = () => {
      setBrowserOnline(true);

      // Browser connectivity alone does not prove backend availability.
      // Reuse the existing refresh path to verify backend/live-feed state.
      refresh();
    };

    const handleOffline = () => {
      setBrowserOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [refresh]);

  useEffect(() => {
    refresh({ initial: true });

    const intervalId = window.setInterval(() => {
      refresh();
    }, refreshIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [refresh, refreshIntervalMs]);

<<<<<<< HEAD
  useEffect(() => clearTelemetryMutationTimer, [
    clearTelemetryMutationTimer,
  ]);

=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  return {
    weather,
    telemetry,
    risk,
    browserOnline,
    backendStatus,
    operatingMode,
    initialLoading,
    refreshing,
    scenarioLoading,
<<<<<<< HEAD
    factors,
=======
    selectedScenario,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
    lastUpdated,
    riskAssessedAt,
    errors,
    freshness,
    refreshIntervalMs,
    riskUnavailableReason: getRiskUnavailableReason(
      weather,
      telemetry,
      errors.risk,
    ),
    refresh,
    changeScenario,
<<<<<<< HEAD
    changeFactors,
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
  };
}