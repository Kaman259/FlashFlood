from datetime import datetime, timezone
<<<<<<< HEAD
from threading import Lock
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

from app.models.risk import RiskAssessmentRequest
from app.models.telemetry import TelemetryRecord, TelemetryScenario


SIMULATED_STATION_ID = "UPSTREAM-DEMO-01"
<<<<<<< HEAD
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
=======


# SIMULATED / DEMONSTRATION DATA ONLY.
# These measurements are fixed for reproducible prototype demonstrations.
# They are not real observations and are not scientifically calibrated.
SCENARIO_RECORDS = {
    TelemetryScenario.NORMAL: TelemetryRecord(
        timestamp=datetime(
            2026, 9, 1, 8, 0, tzinfo=timezone.utc
        ),
        station_id=SIMULATED_STATION_ID,
        river_level_m=1.20,
        river_change_m_per_hour=0.02,
        upstream_discharge_m3_per_s=100.0,
        scenario=TelemetryScenario.NORMAL,
    ),
    TelemetryScenario.WATCH: TelemetryRecord(
        timestamp=datetime(
            2026, 9, 1, 8, 15, tzinfo=timezone.utc
        ),
        station_id=SIMULATED_STATION_ID,
        river_level_m=2.20,
        river_change_m_per_hour=0.15,
        upstream_discharge_m3_per_s=250.0,
        scenario=TelemetryScenario.WATCH,
    ),
    TelemetryScenario.MODERATE_SURGE: TelemetryRecord(
        timestamp=datetime(
            2026, 9, 1, 8, 30, tzinfo=timezone.utc
        ),
        station_id=SIMULATED_STATION_ID,
        river_level_m=3.20,
        river_change_m_per_hour=0.35,
        upstream_discharge_m3_per_s=500.0,
        scenario=TelemetryScenario.MODERATE_SURGE,
    ),
    TelemetryScenario.CRITICAL_SURGE: TelemetryRecord(
        timestamp=datetime(
            2026, 9, 1, 8, 45, tzinfo=timezone.utc
        ),
        station_id=SIMULATED_STATION_ID,
        river_level_m=4.40,
        river_change_m_per_hour=0.75,
        upstream_discharge_m3_per_s=900.0,
        scenario=TelemetryScenario.CRITICAL_SURGE,
    ),
}
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee


class TelemetrySimulator:
    def __init__(self) -> None:
<<<<<<< HEAD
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
=======
        self._current_scenario = TelemetryScenario.NORMAL

    def get_latest(self) -> TelemetryRecord:
        return SCENARIO_RECORDS[
            self._current_scenario
        ].model_copy(deep=True)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

    def select_scenario(
        self,
        scenario: TelemetryScenario,
    ) -> TelemetryRecord:
<<<<<<< HEAD
        return self.set_factors(*SCENARIO_FACTORS[scenario])
=======
        self._current_scenario = scenario
        return self.get_latest()
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee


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
