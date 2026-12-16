from fastapi import APIRouter, Query

from app.models.telemetry import TelemetryRecord, TelemetryScenario
from app.services.telemetry_service import telemetry_simulator


router = APIRouter(
    prefix="/api/telemetry",
    tags=["Telemetry"],
)


@router.get(
    "/latest",
    response_model=TelemetryRecord,
    summary="Get latest simulated telemetry",
)
def get_latest_telemetry() -> TelemetryRecord:
    return telemetry_simulator.get_latest()


@router.get(
    "/simulate",
    response_model=TelemetryRecord,
    summary="Simulate river telemetry from rainfall, soil saturation, and dam release",
)
def simulate_telemetry(
    rain: float = Query(default=0.0, ge=0, le=80),
    saturation: float = Query(default=20.0, ge=0, le=100),
    dam: float = Query(default=0.0, ge=0, le=100),
) -> TelemetryRecord:
    return telemetry_simulator.set_factors(rain, saturation, dam)


@router.get(
    "/demo/{scenario}",
    response_model=TelemetryRecord,
    summary="Apply simulated telemetry factor preset",
)
def select_demo_scenario(
    scenario: TelemetryScenario,
) -> TelemetryRecord:
    return telemetry_simulator.select_scenario(scenario)
