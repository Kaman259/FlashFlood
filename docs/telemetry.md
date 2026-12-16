# Simulated River Telemetry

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
river level       = round(1.0 + 3.6 * stress, 2) m
rise rate         = round(0.8 * stress ** 1.5, 2) m/hour
upstream discharge = round(80 + 920 * stress, 1) m3/s
```

For example, factors `45 mm/hour`, `70%`, and `30%` produce a stress index of
`0.4664`, river level `2.68 m`, rise rate `0.25 m/hour`, and discharge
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
