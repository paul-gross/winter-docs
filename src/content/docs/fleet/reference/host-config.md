---
title: "winter-host.toml keys"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/config/host.json"
---

Every key the file may hold. [Runner settings](/fleet/operate/deployment/runner-settings/) explains what the operational ones do.

**Takes effect** says when a changed value is used: `pass` on the next pass of the loop that reads it, `session` when the next worker session starts, `boot` when the daemon restarts, and `immutable` never, because the value is fixed when the thing it belongs to is created.

| Key | Type | Default | Takes effect | Environment |
| --- | --- | --- | --- | --- |
| `auth.hub_role_default` | string | `"mirror"` | boot |  |
| `auth.session_seconds` | integer | `28800` | pass |  |
| `auth.superuser` | string |  | boot |  |
| `auth.users` | open table |  | boot |  |
| `db_url` | string |  | boot |  |
| `flags` | open table |  | boot |  |
| `host` | string | `"127.0.0.1"` | boot |  |
| `host_token` | string |  | boot | `WR_HOST_TOKEN` |
| `hub_timeout_seconds` | number | `30` | pass |  |
| `hub_url` | string | `"http://127.0.0.1:8421"` | boot |  |
| `loop` | string | `"timed"` | boot |  |
| `port` | integer | `8431` | boot |  |
| `public_url` | string or list of strings |  | boot |  |
| `retention.credential_renewal_days` | integer | `1` | pass |  |
| `retention.execution_observation_days` | integer | `1` | pass |  |
| `retention.heartbeat_days` | integer | `1` | pass |  |
| `retention.outbound_days` | integer | `7` | pass |  |
| `retention.usage_sample_days` | integer | `1` | pass |  |
| `runner[].agents` | integer |  | pass |  |
| `runner[].claude_code.binary` | string | `"claude"` | session |  |
| `runner[].claude_code.default_model` | string | `"claude-opus-5"` | session |  |
| `runner[].claude_code.enabled` | boolean | `true` | pass |  |
| `runner[].claude_code.transcript.context_tail_bytes` | integer | `1048576` | session |  |
| `runner[].claude_code.transcript.max_batch_bytes` | integer | `8388608` | session |  |
| `runner[].claude_code.transcript.max_file_bytes` | integer | `67108864` | session |  |
| `runner[].context.sample_interval_seconds` | integer | `60` | pass |  |
| `runner[].context.warn_tokens` | integer |  | pass |  |
| `runner[].cost.chunk_cap_usd` | number |  | pass |  |
| `runner[].cost.runner_ceiling_usd` | number |  | pass |  |
| `runner[].cost.window_hours` | number | `24` | pass |  |
| `runner[].effort.aliases` | open table |  | session |  |
| `runner[].gates` | list of strings | `[]` | pass |  |
| `runner[].harness.autonomy` | string |  | session |  |
| `runner[].harness.config_dir` | string |  | session |  |
| `runner[].harness.identity_timeout_seconds` | number | `60` | pass |  |
| `runner[].id` | string |  | immutable |  |
| `runner[].judgement.check_output_chars` | integer | `4000` | pass |  |
| `runner[].judgement.verdict_stale_after_seconds` | integer | `900` | pass |  |
| `runner[].models.aliases` | open table |  | session |  |
| `runner[].models.supported` | list of strings |  | session |  |
| `runner[].name` (required) | string |  | pass |  |
| `runner[].node_defaults.checks_timeout_seconds` | integer | `600` | session |  |
| `runner[].node_defaults.nudges` | integer | `1` | session |  |
| `runner[].node_defaults.retries_max` | integer | `2` | session |  |
| `runner[].node_defaults.time_limit_seconds` | integer |  | session |  |
| `runner[].opencode.auth_path` | string |  | session |  |
| `runner[].opencode.binary` | string | `"opencode"` | session |  |
| `runner[].opencode.effort.aliases` | open table |  | session |  |
| `runner[].opencode.enabled` | boolean | `true` | pass |  |
| `runner[].opencode.models.aliases` | open table |  | session |  |
| `runner[].opencode.models.supported` | list of strings |  | session |  |
| `runner[].opencode.worker_config_path` | string |  | session |  |
| `runner[].overload.attempts` | integer | `5` | pass |  |
| `runner[].overload.backoff_base_seconds` | integer | `60` | pass |  |
| `runner[].overload.backoff_cap_seconds` | integer | `900` | pass |  |
| `runner[].projects[].project` (required) | string |  | pass |  |
| `runner[].projects[].workspace` (required) | string |  | pass |  |
| `runner[].queue.strict` | boolean | `false` | pass |  |
| `runner[].runner_prompt` | string | `""` | session |  |
| `runner[].runner_prompt_file` | string | `""` | session |  |
| `runner[].subscription` | string |  | pass |  |
| `runner[].throttle.budget.usd` | number |  | pass |  |
| `runner[].throttle.budget.window_hours` | number | `24` | pass |  |
| `runner[].throttle.on_decline` | string | `"hold"` | pass |  |
| `runner[].throttle.on_usage_limit` | string | `"hold"` | pass |  |
| `runner[].throttle.pace.lead_pct` | number | `5` | pass |  |
| `runner[].throttle.pace.taper[].from_pct` | number |  | pass |  |
| `runner[].throttle.pace.taper[].lead_pct` | number |  | pass |  |
| `runner[].throttle.pace.window` | string |  | pass |  |
| `runner[].throttle.schedule.days` | list of strings |  | pass |  |
| `runner[].throttle.schedule.hours` | list of strings |  | pass |  |
| `runner[].throttle.utilization.below_pct` | number |  | pass |  |
| `runner[].throttle.utilization.windows` | list of strings |  | pass |  |
| `runner[].transcripts_root` | string | `""` | session |  |
| `runner[].worker.env` | open table |  | session |  |
| `runner[].worker.env_file` | string |  | session |  |
| `runner[].worker.env_passthrough` | list of strings | `[]` | session |  |
| `runner[].worker.path_prepend` | list of strings | `[]` | session |  |
| `runner[].worker.shell` | string | `"/bin/bash"` | session |  |
| `session_secret_env` | string | `"WR_SESSION_SECRET"` | boot |  |
| `shutdown_drain_seconds` | number | `60` | pass |  |
| `subscription[].assumed_reset_seconds` | integer | `1800` | pass |  |
| `subscription[].credentials_path` | string |  | pass |  |
| `subscription[].name` (required) | string |  | pass |  |
| `subscription[].provider` (required) | string |  | immutable |  |
| `subscription[].sample_interval_seconds` | integer | `300` | pass |  |
| `subscription[].slug` (required) | string |  | immutable |  |
| `subscription[].unconfirmed_grace_seconds` | integer | `3600` | pass |  |
| `subscription[].usage_api_base` | string |  | pass |  |
| `tick_seconds` | number | `30` | pass |  |
| `tools.env_passthrough` | list of strings | `[]` | session |  |
| `tools.path_prepend` | list of strings | `[]` | session |  |
| `tracing.batch_limit` | integer | `200` | pass |  |
| `tracing.harness_telemetry` | boolean | `false` | session |  |
| `tracing.max_lag_seconds` | integer | `86400` | pass |  |
| `tracing.platform` | boolean | `false` | boot |  |
| `tracing.platform_sample_ratio` | number | `0.01` | boot |  |
| `tracing.replay_max_window` | integer | `604800` | pass |  |
| `tracing.settle_seconds` | integer | `300` | pass |  |
| `tracing.sweep_seconds` | integer | `60` | pass |  |
| `tracing.worker_program_services` | open table |  | session |  |
| `tracing.worker_programs` | boolean | `false` | session |  |
| `transcripts.chunk_max_bytes` | integer |  | pass |  |
| `transcripts.record_max_bytes` | integer |  | pass |  |
| `transcripts.ship` | boolean | `false` | pass |  |
| `trusted_proxies` | list of strings |  | boot |  |
| `worker_scratch.root` | string |  | boot |  |
| `worker_stdout.retention_days` | integer | `14` | pass |  |
| `workers.hung_after_seconds` | integer | `3600` | pass |  |
| `workers.no_progress_after_seconds` | integer | `900` | pass |  |
| `workspace[].base_branch` | string | `"main"` | pass |  |
| `workspace[].envs` | list of strings | `["e1"]` | pass |  |
| `workspace[].git_timeout_seconds` | number |  | session |  |
| `workspace[].id` (required) | string |  | immutable |  |
| `workspace[].max_environments` | integer | `10` | pass |  |
| `workspace[].prompt` | string | `""` | session |  |
| `workspace[].prompt_file` | string | `""` | session |  |
| `workspace[].prompt_package` | string | `""` | session |  |
| `workspace[].provider` | string | `"winter"` | pass |  |
| `workspace[].repo[].name` (required) | string |  | pass |  |
| `workspace[].repo[].url` (required) | string |  | pass |  |
| `workspace[].root` | string | `""` | pass |  |
| `workspace[].winter_timeout_seconds` | number | `120` | session |  |

## Deprecated keys

Still read, and to be removed.

| Key | Replaced by |
| --- | --- |
| `base_branch` | workspace[].base_branch |
| `claude_code` | runner[].claude_code |
| `claude_code_credentials_path` | runner[].claude_code_credentials_path |
| `context` | runner[].context |
| `cost` | runner[].cost |
| `effort` | runner[].effort |
| `envs` | workspace[].envs |
| `external_subscription_usage` | subscription |
| `gates` | runner[].gates |
| `harness` | runner[].harness |
| `harness_binary` | runner[].harness_binary |
| `harness_permission_mode` | runner[].harness_permission_mode |
| `hub_tokens` | sealed runner hub token records |
| `max_agents` | runner[].agents |
| `max_environments` | workspace[].max_environments |
| `models` | runner[].models |
| `name` | runner[].name |
| `opencode` | runner[].opencode |
| `projects` | runner[].projects |
| `prompt` | workspace[].prompt |
| `prompt_file` | workspace[].prompt_file |
| `prompt_package` | workspace[].prompt_package |
| `provider` | workspace[].provider |
| `queue` | runner[].queue |
| `repo` | workspace[].repo |
| `root` | workspace[].root |
| `runner[].claude_code_credentials_path` |  |
| `runner[].external_subscription_usage` | subscription |
| `runner[].harness_binary` | runner[].claude_code.binary |
| `runner[].harness_permission_mode` | runner[].harness.autonomy |
| `runner[].max_agents` | runner[].agents |
| `runner[].projects[].agents` | runner[].agents |
| `runner[].runner_id` | runner[].id |
| `runner[].token_env` |  |
| `runner[].worker_settings_path` |  |
| `runner[].workspace_envs` | workspace[].envs |
| `runner[].workspace_id` | workspace[].id |
| `runner[].workspace_prompt` | workspace[].prompt |
| `runner[].workspace_prompt_file` | workspace[].prompt_file |
| `runner[].workspace_prompt_package` | workspace[].prompt_package |
| `runner[].workspace_provider` | workspace[].provider |
| `runner[].workspace_repo` | workspace[].repo |
| `runner[].workspace_root` | workspace[].root |
| `runner_id` | runner[].id |
| `runner_prompt` | runner[].runner_prompt |
| `runner_prompt_file` | runner[].runner_prompt_file |
| `token_env` |  |
| `transcripts_root` | runner[].transcripts_root |
| `worker` | runner[].worker |
| `worker_settings_path` | runner[].worker_settings_path |
| `workspace_envs` | workspace[].envs |
| `workspace_id` | workspace[].id |
| `workspace_prompt` | workspace[].prompt |
| `workspace_prompt_file` | workspace[].prompt_file |
| `workspace_prompt_package` | workspace[].prompt_package |
| `workspace_provider` | workspace[].provider |
| `workspace_repo` | workspace[].repo |
| `workspace_root` | workspace[].root |
