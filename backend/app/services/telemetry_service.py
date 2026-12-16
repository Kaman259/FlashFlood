from datetime import datetime, timezone
from threading import Lock

from app.models.risk import RiskAssessmentRequest
from app.models.telemetry import TelemetryRecord, TelemetryScenario


SIMULATED_STATION_ID = "UPSTREAM-DEMO-01"
MAX_RAINFALL_MM_H = 80.0

# These demonstration presets are chosen to land in their named stress bands.
SCENARIO_FACTORS = {
    TelemetryScenario.NORMAL: (5.0, 20.0, 0.0),
    TelemetryScenario.WATCH: (25.0, 50.0, 25.0),
    TelemetryScenario.MODERATE_SURGE: (50.0, 70.0, 30.0),
    TelemetryScenario.CRITICAL_SURGE: (70.0, 90.0, 60.0),
}


def _label_for(stress: float) -> TelemetryScenario:
    if stress >= 0.75:
        return TelemetryScenario.CRITICAL_SURGE
    if stress >= 0.50:
        return TelemetryScenario.MODERATE_SURGE
    if stress >= 0.25:
        return TelemetryScenario.WATCH
    return TelemetryScenario.NORMAL


def factors_to_telemetry(
    rain_mm_h: float,
    saturation: float,
    dam_release: float,
) -> TelemetryRecord:
    rain = min(max(rain_mm_h, 0.0), MAX_RAINFALL_MM_H)
    soil_saturation = min(max(saturation, 0.0), 100.0)
    reservoir_release = min(max(dam_release, 0.0), 100.0)

    rain_n = rain / MAX_RAINFALL_MM_H
    sat_n = soil_saturation / 100.0
    dam_n = reservoir_release / 100.0
    stress = min(
        1.0,
        0.55 * rain_n * (0.5 + 0.5 * sat_n)
        + 0.25 * sat_n * rain_n
        + 0.35 * dam_n,
    )

    return TelemetryRecord(
        timestamp=datetime.now(timezone.utc),
        station_id=SIMULATED_STATION_ID,
        river_level_m=round(1.0 + 3.6 * stress, 2),
        river_change_m_per_hour=round(0.8 * stress**1.5, 2),
        upstream_discharge_m3_per_s=round(80 + 920 * stress, 1),
        scenario=_label_for(stress),
        rain_mm_h=rain,
        soil_saturation_percent=soil_saturation,
        dam_release_percent=reservoir_release,
        stress_index=stress,
    )


class TelemetrySimulator:
    def __init__(self) -> None:
        self._lock = Lock()
        self._factors = {
            "rain": 0.0,
            "saturation": 20.0,
            "dam": 0.0,
        }

    def get_latest(self) -> TelemetryRecord:
        with self._lock:
            factors = dict(self._factors)
        return factors_to_telemetry(
            factors["rain"],
            factors["saturation"],
            factors["dam"],
        )

    def set_factors(
        self,
        rain: float,
        saturation: float,
        dam: float,
    ) -> TelemetryRecord:
        with self._lock:
            self._factors = {
                "rain": rain,
                "saturation": saturation,
                "dam": dam,
            }
        return self.get_latest()

    def select_scenario(
        self,
        scenario: TelemetryScenario,
    ) -> TelemetryRecord:
        return self.set_factors(*SCENARIO_FACTORS[scenario])


telemetry_simulator = TelemetrySimulator()


def telemetry_to_risk_request(
    telemetry: TelemetryRecord,
    live_rainfall_intensity_mm_per_hour: float,
    forecast_rainfall_intensity_mm_per_hour: float,
) -> RiskAssessmentRequest:
    return RiskAssessmentRequest(
        live_rainfall_intensity_mm_per_hour=live_rainfall_intensity_mm_per_hour,
        forecast_rainfall_intensity_mm_per_hour=forecast_rainfall_intensity_mm_per_hour,
        river_level_m=telemetry.river_level_m,
        river_change_m_per_hour=telemetry.river_change_m_per_hour,
        upstream_discharge_m3_per_s=telemetry.upstream_discharge_m3_per_s,
        station_id=telemetry.station_id,
    )
