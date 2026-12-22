---
title: "winter-hub.toml keys"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/config/hub.json"
---

Every key the file may hold. [Hub settings](/fleet/operate/deployment/hub-settings/) explains what the operational ones do.

**Takes effect** says when a changed value is used: `pass` on the next pass of the loop that reads it, `session` when the next worker session starts, `boot` when the daemon restarts, and `immutable` never, because the value is fixed when the thing it belongs to is created.

| Key | Type | Default | Takes effect | Environment |
| --- | --- | --- | --- | --- |
| `action_pass_seconds` | integer | `300` | pass |  |
| `annotation_interval_seconds` | integer | `120` | pass |  |
| `auth.login_throttle.capacity` | integer | `10` | pass |  |
| `auth.login_throttle.enabled` | boolean | `true` | pass |  |
| `auth.login_throttle.refill_seconds` | number | `6` | pass |  |
| `auth.mode` | string | `"none"` | boot |  |
| `auth.oauth.provider[].api_base` | string |  | boot |  |
| `auth.oauth.provider[].client_id` (required) | string |  | boot |  |
| `auth.oauth.provider[].client_secret_env` (required) | string |  | boot |  |
| `auth.oauth.provider[].display_name` (required) | string |  | boot |  |
| `auth.oauth.provider[].emails_authoritative` | boolean | `false` | boot |  |
| `auth.oauth.provider[].issuer` | string |  | boot |  |
| `auth.oauth.provider[].name` (required) | string |  | boot |  |
| `auth.oauth.provider[].type` (required) | string |  | boot |  |
| `auth.session_idle_seconds` | integer | `86400` | pass |  |
| `auth.session_max_age_seconds` | integer | `2592000` | pass |  |
| `auth.superuser` | string |  | boot |  |
| `close_forge_writes_enabled` | boolean | `true` | pass |  |
| `db_url` | string |  | boot | `WH_DB_URL` |
| `delivery_tick_seconds` | number | `2` | pass |  |
| `egress.backfill_max_window` | integer | `604800` | pass |  |
| `egress.batch_limit` | integer | `5000` | pass |  |
| `egress.datasets` | list of strings | `["steps","invocations","events"]` | pass |  |
| `egress.directory` | string |  | boot |  |
| `egress.extractor_versions` | string | `"current"` | pass |  |
| `egress.file_paths` | string | `"relative"` | boot |  |
| `egress.format` | string | `"ndjson"` | boot |  |
| `egress.max_rows_per_file` | integer | `100000` | pass |  |
| `egress.min_free_bytes` | integer | `1073741824` | pass |  |
| `egress.path_key_env` | string | `"WH_EGRESS_PATH_KEY"` | boot |  |
| `egress.settle_seconds` | integer | `300` | pass |  |
| `egress.sweep_seconds` | integer | `60` | pass |  |
| `flags` | open table |  | boot |  |
| `follow_latest` | boolean | `false` | boot |  |
| `host` | string | `"127.0.0.1"` | boot | `WH_HOST` |
| `node_defaults.bounce_cap` | integer | `5` | pass |  |
| `node_defaults.ci_reruns` | integer | `1` | pass |  |
| `node_defaults.park_poll_floor_seconds` | integer | `120` | pass |  |
| `node_defaults.poll_interval_seconds` | integer | `30` | pass |  |
| `node_defaults.poll_timeout_seconds` | integer | `10800` | pass |  |
| `node_defaults.stuck_after` | integer | `3` | pass |  |
| `port` | integer | `8421` | boot | `WH_PORT` |
| `produces_mode` | string | `"warn"` | pass |  |
| `public_url` | string |  | boot |  |
| `route_token_mode` | string | `"warn"` | pass |  |
| `runner_offline_after_seconds` | integer | `300` | pass |  |
| `runner_usage_stale_after_seconds` | integer | `900` | pass |  |
| `sweeps.cadence.interval_seconds` | integer | `60` | pass |  |
| `sweeps.cadence.mode` | string | `"timed"` | boot |  |
| `sweeps.close_drain.interval_seconds` | integer | `60` | pass |  |
| `sweeps.close_drain.mode` | string | `"timed"` | boot |  |
| `sweeps.egress.mode` | string | `"timed"` | boot |  |
| `sweeps.event_derivation.interval_seconds` | integer | `60` | pass |  |
| `sweeps.event_derivation.mode` | string | `"timed"` | boot |  |
| `sweeps.forge_status.mode` | string | `"timed"` | boot |  |
| `sweeps.tenant_teardown.interval_seconds` | integer | `30` | pass |  |
| `sweeps.tenant_teardown.mode` | string | `"timed"` | boot |  |
| `sweeps.trace_export.mode` | string | `"timed"` | boot |  |
| `tracing.batch_limit` | integer | `200` | pass |  |
| `tracing.max_lag_seconds` | integer | `86400` | pass |  |
| `tracing.platform` | boolean | `false` | boot |  |
| `tracing.platform_sample_ratio` | number | `0.01` | boot |  |
| `tracing.replay_max_window` | integer | `604800` | pass |  |
| `tracing.settle_seconds` | integer | `300` | pass |  |
| `tracing.sweep_seconds` | integer | `60` | pass |  |
| `transcripts.chunk_budget_max_bytes` | integer | `67108864` | pass |  |
| `transcripts.record_max_bytes` | integer | `10485760` | pass |  |
| `transcripts.runner_daily_rate_max_bytes` | integer | `2147483648` | pass |  |
| `trusted_proxies` | list of strings |  | boot |  |

## Deprecated keys

Still read, and to be removed.

| Key | Replaced by |
| --- | --- |
| `pm_source` | work_source |
| `tracing.harness_telemetry` | tracing.harness_telemetry in winter-host.toml |
| `tracing.worker_program_services` | tracing.worker_program_services in winter-host.toml |
| `tracing.worker_programs` | tracing.worker_programs in winter-host.toml |
| `work_source` | work source records |
| `work_source[].annotate` |  |
| `work_source[].api_base` |  |
| `work_source[].close` |  |
| `work_source[].name` |  |
| `work_source[].provider` |  |
| `work_source[].repo` |  |
| `work_source[].token_env` |  |
| `work_source[].web_base` |  |
