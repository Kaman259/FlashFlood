# Simulated River Telemetry

<<<<<<< HEAD
FlashFlood computes simulated telemetry from three adjustable demonstration
factors. The output is not a live sensor reading, hydrological forecast, or
scientifically calibrated river model.

## Simulation factors

| Factor | Range | Default |
| --- | ---: | ---: |
| Upstream rainfall (Mokokchung) | 0-80 mm/hour | 0 |
| Soil saturation | 0-100% | 20 |
| Dam / reservoir release | 0-100% | 0 |

The backend normalizes the factors to 0-1 and calculates:

```text
rain_n = rainfall_mm_h / 80
sat_n = saturation_percent / 100
dam_n = dam_release_percent / 100

stress = min(
    1,
    0.55 * rain_n * (0.5 + 0.5 * sat_n)
    + 0.25 * sat_n * rain_n
    + 0.35 * dam_n
)
```

Higher soil saturation increases runoff from rainfall; reservoir release adds
stress directly. The resulting continuous values are:

```text
river level       = piecewise interpolation of the CWC gauge scale (89.00 to 94.35 m)
rise rate         = round(0.8 * stress ** 1.5, 2) m/hour
upstream discharge = round(80 + 920 * stress, 1) m3/s
```

For example, factors `45 mm/hour`, `70%`, and `30%` produce a stress index of
`0.4664`, river level `91.27 m`, rise rate `0.25 m/hour`, and discharge
`509.1 m3/s`.

The displayed scenario is derived from stress:

| Stress index | Scenario |
| ---: | --- |
| Below 0.25 | NORMAL |
| 0.25 to below 0.50 | WATCH |
| 0.50 to below 0.75 | MODERATE SURGE |
| 0.75 to 1.0 | CRITICAL SURGE |

The dashboard's four scenario buttons are quick factor presets, not fixed river
readings:

| Preset | Rainfall | Saturation | Dam release |
| --- | ---: | ---: | ---: |
| NORMAL | 5 mm/hour | 20% | 0% |
| WATCH | 25 mm/hour | 50% | 25% |
| MODERATE SURGE | 50 mm/hour | 70% | 30% |
| CRITICAL SURGE | 70 mm/hour | 90% | 60% |

## API

`GET /api/telemetry/simulate?rain=45&saturation=70&dam=30`

Validates the factor ranges and stores them in application memory, then returns
a newly computed telemetry record.

`GET /api/telemetry/latest`

Returns the computed record for the current factor values. Each record gets a
current UTC timestamp.

`GET /api/telemetry/demo/{scenario}`

Applies the corresponding quick factor preset and returns its computed record.
Supported values are `normal`, `watch`, `moderate-surge`, and `critical-surge`.

## Risk-engine connection

The calculated river level, rise rate, and discharge flow through the existing
backend risk engine, where the configured demo-station thresholds determine
the resulting risk band. Current and forecast rainfall from the weather feed
remain separate risk inputs; full current weather coverage is still required
for a new risk assessment.

The thresholds and this factor-to-river relationship are demonstration values.
A real deployment would require validated gauges, reservoir data, locally
calibrated hydrology, and approval from responsible authorities.
=======
FlashFlood currently uses deterministic simulated upstream river telemetry for demonstration and testing. It does not represent a live sensor network or real river measurements.

## Telemetry fields

- `timestamp`: fixed UTC time assigned to the demo record
- `station_id`: simulated upstream monitoring-station identifier
- `river_level_m`: river level in metres relative to the demo station datum
- `river_change_m_per_hour`: rate of river-level change in metres per hour
- `upstream_discharge_m3_per_s`: simulated upstream discharge in cubic metres per second
- `scenario`: selected demonstration scenario
- `data_source`: always `SIMULATED_DEMONSTRATION`

## Demo scenarios

| Scenario | River level | Change rate | Upstream discharge |
| --- | ---: | ---: | ---: |
| normal | 89.13 m | 0.02 m/hour | 100 m3/s |
| watch | 90.42 m | 0.15 m/hour | 250 m3/s |
| moderate-surge | 91.43 m | 0.35 m/hour | 500 m3/s |
| critical-surge | 93.29 m | 0.75 m/hour | 900 m3/s |

All values in this table are fixed simulated demonstration data.

They are not real measurements, hydrological forecasts, or scientifically calibrated warning thresholds.

## API

`GET /api/telemetry/latest`

Returns the currently selected simulated telemetry record.

`GET /api/telemetry/demo/{scenario}`

Selects one of:

- `normal`
- `watch`
- `moderate-surge`
- `critical-surge`

The selected state is stored only in application memory and resets to `normal` when the backend restarts.

## Risk-engine connection

Telemetry does not contain risk calculations.

The integration flow is:

Telemetry record
+
rainfall input
->
`telemetry_to_risk_request()`
->
`RiskAssessmentRequest`
->
existing risk service

The telemetry adapter supplies:

- river level
- river-level change
- upstream discharge
- station ID

Live rainfall and forecast rainfall remain separate inputs so the telemetry service does not become responsible for weather data.

The risk service classifies upstream discharge using centralized prototype demo-station thresholds together with rainfall, river level, and river-level change.

A real deployment would replace the simulated telemetry with validated station or sensor data and locally calibrated hydrological thresholds.


>>>>>>> 2b6fa3c94e2bb81361281b25d9918fed6a48e8ee
