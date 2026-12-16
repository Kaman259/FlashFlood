<<<<<<< HEAD
from fastapi import APIRouter, Query
=======
from fastapi import APIRouter
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee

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
<<<<<<< HEAD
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
=======
    "/demo/{scenario}",
    response_model=TelemetryRecord,
    summary="Select simulated telemetry scenario",
>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
)
def select_demo_scenario(
    scenario: TelemetryScenario,
) -> TelemetryRecord:
    return telemetry_simulator.select_scenario(scenario)
