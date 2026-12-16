import unittest
<<<<<<< HEAD
from datetime import datetime, timezone
=======
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.main import app
<<<<<<< HEAD
from app.models.risk import RiskLevel
from app.models.telemetry import TelemetryRecord, TelemetryScenario
from app.services.risk_service import evaluate_risk
from app.services.telemetry_service import (
    SIMULATED_STATION_ID,
    factors_to_telemetry,
=======
from app.models.telemetry import TelemetryRecord, TelemetryScenario
from app.services.telemetry_service import (
    SCENARIO_RECORDS,
    SIMULATED_STATION_ID,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
    telemetry_simulator,
    telemetry_to_risk_request,
)


class TelemetryTests(unittest.TestCase):
    def setUp(self) -> None:
        self.client = TestClient(app)
        telemetry_simulator.select_scenario(TelemetryScenario.NORMAL)

    def test_telemetry_model_validation(self):
        record = TelemetryRecord(
            timestamp="2026-09-01T08:00:00Z",
            station_id="TEST-STATION",
            river_level_m=1.5,
            river_change_m_per_hour=0.05,
            upstream_discharge_m3_per_s=120.0,
            scenario=TelemetryScenario.NORMAL,
        )

        self.assertEqual(record.station_id, "TEST-STATION")
        self.assertEqual(record.river_level_m, 1.5)
        self.assertEqual(record.upstream_discharge_m3_per_s, 120.0)

    def test_normal_scenario(self):
        record = telemetry_simulator.select_scenario(
            TelemetryScenario.NORMAL
        )

<<<<<<< HEAD
        self.assertEqual(record.rain_mm_h, 5.0)
        self.assertEqual(record.soil_saturation_percent, 20.0)
        self.assertEqual(record.dam_release_percent, 0.0)
        self.assertEqual(record.scenario, TelemetryScenario.NORMAL)
=======
        self.assertEqual(record.river_level_m, 1.20)
        self.assertEqual(record.river_change_m_per_hour, 0.02)
        self.assertEqual(record.upstream_discharge_m3_per_s, 100.0)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

    def test_watch_scenario(self):
        record = telemetry_simulator.select_scenario(
            TelemetryScenario.WATCH
        )

<<<<<<< HEAD
        self.assertEqual(record.rain_mm_h, 25.0)
        self.assertEqual(record.soil_saturation_percent, 50.0)
        self.assertEqual(record.dam_release_percent, 25.0)
        self.assertEqual(record.scenario, TelemetryScenario.WATCH)
=======
        self.assertEqual(record.river_level_m, 2.20)
        self.assertEqual(record.river_change_m_per_hour, 0.15)
        self.assertEqual(record.upstream_discharge_m3_per_s, 250.0)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

    def test_moderate_surge_scenario(self):
        record = telemetry_simulator.select_scenario(
            TelemetryScenario.MODERATE_SURGE
        )

<<<<<<< HEAD
        self.assertEqual(record.rain_mm_h, 50.0)
        self.assertEqual(record.soil_saturation_percent, 70.0)
        self.assertEqual(record.dam_release_percent, 30.0)
        self.assertEqual(
            record.scenario,
            TelemetryScenario.MODERATE_SURGE,
        )
=======
        self.assertEqual(record.river_level_m, 3.20)
        self.assertEqual(record.river_change_m_per_hour, 0.35)
        self.assertEqual(record.upstream_discharge_m3_per_s, 500.0)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

    def test_critical_surge_scenario(self):
        record = telemetry_simulator.select_scenario(
            TelemetryScenario.CRITICAL_SURGE
        )

<<<<<<< HEAD
        self.assertEqual(record.rain_mm_h, 70.0)
        self.assertEqual(record.soil_saturation_percent, 90.0)
        self.assertEqual(record.dam_release_percent, 60.0)
        self.assertEqual(record.scenario, TelemetryScenario.CRITICAL_SURGE)

    def test_fields_and_demo_source(self):
        record = telemetry_simulator.get_latest()

        self.assertEqual(record.station_id, SIMULATED_STATION_ID)
        self.assertLess(
            abs(
                (
                    datetime.now(timezone.utc) - record.timestamp
                ).total_seconds()
            ),
            2.0,
        )
=======
        self.assertEqual(record.river_level_m, 4.40)
        self.assertEqual(record.river_change_m_per_hour, 0.75)
        self.assertEqual(record.upstream_discharge_m3_per_s, 900.0)

    def test_fields_and_demo_source(self):
        record = SCENARIO_RECORDS[TelemetryScenario.NORMAL]

        self.assertEqual(record.station_id, SIMULATED_STATION_ID)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        self.assertEqual(
            record.data_source,
            "SIMULATED_DEMONSTRATION",
        )

        self.assertIsInstance(record.river_level_m, float)
        self.assertIsInstance(
            record.river_change_m_per_hour,
            float,
        )
        self.assertIsInstance(
            record.upstream_discharge_m3_per_s,
            float,
        )

<<<<<<< HEAD
    def test_factors_produce_continuous_telemetry_with_current_timestamp(self):
        record = factors_to_telemetry(45.0, 70.0, 30.0)

        self.assertEqual(record.scenario, TelemetryScenario.WATCH)
        self.assertEqual(record.river_level_m, 2.68)
        self.assertEqual(record.river_change_m_per_hour, 0.25)
        self.assertEqual(record.upstream_discharge_m3_per_s, 509.1)
        self.assertAlmostEqual(record.stress_index, 0.46640625)
        self.assertEqual(record.rain_mm_h, 45.0)

    def test_stress_bands_cover_all_preset_scenarios(self):
        presets = [
            (5.0, 20.0, 0.0, TelemetryScenario.NORMAL),
            (25.0, 50.0, 25.0, TelemetryScenario.WATCH),
            (50.0, 70.0, 30.0, TelemetryScenario.MODERATE_SURGE),
            (70.0, 90.0, 60.0, TelemetryScenario.CRITICAL_SURGE),
        ]

        for rain, saturation, dam, expected in presets:
            with self.subTest(expected=expected):
                self.assertEqual(
                    factors_to_telemetry(rain, saturation, dam).scenario,
                    expected,
                )

    def test_computed_river_values_reach_each_existing_risk_band(self):
        presets = [
            (5.0, 20.0, 0.0, RiskLevel.GREEN),
            (25.0, 50.0, 25.0, RiskLevel.YELLOW),
            (50.0, 70.0, 30.0, RiskLevel.ORANGE),
            (70.0, 90.0, 60.0, RiskLevel.RED),
        ]

        for rain, saturation, dam, expected in presets:
            with self.subTest(expected=expected):
                telemetry = factors_to_telemetry(
                    rain,
                    saturation,
                    dam,
                )
                request = telemetry_to_risk_request(
                    telemetry,
                    live_rainfall_intensity_mm_per_hour=0.0,
                    forecast_rainfall_intensity_mm_per_hour=0.0,
                )
                self.assertEqual(evaluate_risk(request).risk_level, expected)
=======
    def test_scenario_output_is_deterministic(self):
        first = telemetry_simulator.select_scenario(
            TelemetryScenario.MODERATE_SURGE
        )

        second = telemetry_simulator.select_scenario(
            TelemetryScenario.MODERATE_SURGE
        )

        self.assertEqual(first, second)
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

    def test_invalid_values_are_rejected(self):
        invalid_cases = [
            {
                "river_level_m": -1.0,
                "river_change_m_per_hour": 0.0,
                "upstream_discharge_m3_per_s": 100.0,
            },
            {
                "river_level_m": 101.0,
                "river_change_m_per_hour": 0.0,
                "upstream_discharge_m3_per_s": 100.0,
            },
            {
                "river_level_m": 1.0,
                "river_change_m_per_hour": 21.0,
                "upstream_discharge_m3_per_s": 100.0,
            },
            {
                "river_level_m": 1.0,
                "river_change_m_per_hour": 0.0,
                "upstream_discharge_m3_per_s": -1.0,
            },
            {
                "river_level_m": 1.0,
                "river_change_m_per_hour": 0.0,
                "upstream_discharge_m3_per_s": 100001.0,
            },
        ]

        for values in invalid_cases:
            with self.subTest(values=values):
                with self.assertRaises(ValidationError):
                    TelemetryRecord(
                        timestamp="2026-09-01T08:00:00Z",
                        station_id="TEST-STATION",
                        scenario=TelemetryScenario.NORMAL,
                        **values,
                    )

    def test_empty_station_id_is_rejected(self):
        with self.assertRaises(ValidationError):
            TelemetryRecord(
                timestamp="2026-09-01T08:00:00Z",
                station_id="",
                river_level_m=1.0,
                river_change_m_per_hour=0.0,
                upstream_discharge_m3_per_s=100.0,
                scenario=TelemetryScenario.NORMAL,
            )

<<<<<<< HEAD
    def test_latest_endpoint_returns_current_computed_telemetry(self):
=======
    def test_latest_endpoint_returns_current_scenario(self):
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        telemetry_simulator.select_scenario(
            TelemetryScenario.WATCH
        )

<<<<<<< HEAD
        response = self.client.get("/api/telemetry/latest")
=======
        response = self.client.get(
            "/api/telemetry/latest"
        )
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json()["scenario"],
            "watch",
        )
        self.assertEqual(
<<<<<<< HEAD
            response.json()["rain_mm_h"],
            25.0,
        )
        self.assertEqual(
            response.json()["dam_release_percent"],
            25.0,
        )

    def test_simulate_endpoint_sets_factors_and_calculates_metrics(self):
        response = self.client.get(
            "/api/telemetry/simulate?rain=50&saturation=70&dam=30"
        )

        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertEqual(body["scenario"], "moderate-surge")
        self.assertEqual(body["stress_index"], 0.5065625)
        self.assertEqual(body["river_level_m"], 2.82)
        self.assertEqual(body["river_change_m_per_hour"], 0.29)
        self.assertEqual(body["upstream_discharge_m3_per_s"], 546.0)

    def test_simulate_endpoint_validates_factor_ranges(self):
        for query in ("rain=81", "saturation=-1", "dam=101"):
            with self.subTest(query=query):
                response = self.client.get(
                    f"/api/telemetry/simulate?{query}"
                )
                self.assertEqual(response.status_code, 422)

=======
            response.json()["river_level_m"],
            2.2,
        )
        self.assertEqual(
            response.json()["upstream_discharge_m3_per_s"],
            250.0,
        )

>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
    def test_demo_scenario_endpoint(self):
        response = self.client.get(
            "/api/telemetry/demo/critical-surge"
        )

        self.assertEqual(response.status_code, 200)

        body = response.json()

        self.assertEqual(
            body["scenario"],
            "critical-surge",
        )
        self.assertEqual(
<<<<<<< HEAD
            body["dam_release_percent"],
            60.0,
=======
            body["river_level_m"],
            4.4,
        )
        self.assertEqual(
            body["river_change_m_per_hour"],
            0.75,
        )
        self.assertEqual(
            body["upstream_discharge_m3_per_s"],
            900.0,
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
        )

    def test_invalid_scenario_endpoint_is_rejected(self):
        response = self.client.get(
            "/api/telemetry/demo/not-a-scenario"
        )

        self.assertEqual(response.status_code, 422)

    def test_telemetry_to_risk_request_conversion(self):
        telemetry = telemetry_simulator.select_scenario(
            TelemetryScenario.MODERATE_SURGE
        )

        request = telemetry_to_risk_request(
            telemetry,
            live_rainfall_intensity_mm_per_hour=12.5,
            forecast_rainfall_intensity_mm_per_hour=35.0,
        )

        self.assertEqual(
            request.live_rainfall_intensity_mm_per_hour,
            12.5,
        )
        self.assertEqual(
            request.forecast_rainfall_intensity_mm_per_hour,
            35.0,
        )
        self.assertEqual(
            request.river_level_m,
            telemetry.river_level_m,
        )
        self.assertEqual(
            request.river_change_m_per_hour,
            telemetry.river_change_m_per_hour,
        )
        self.assertEqual(
            request.upstream_discharge_m3_per_s,
            telemetry.upstream_discharge_m3_per_s,
        )
        self.assertEqual(
            request.station_id,
            telemetry.station_id,
        )

if __name__ == "__main__":
    unittest.main()


