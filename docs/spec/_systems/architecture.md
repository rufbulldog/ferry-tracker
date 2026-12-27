---
type: l3-system
spec_version: 1
name: architecture
discovered_from: code-graph + repo config
resource_count: 19
extractor_version: 1.0.2
renderer_version: 1.0.2
last_audited: 2026-12-27T22:46:46.229Z
---

# Architecture overview — System Spec

Repo-level view of how the source folders depend on each other, aggregated from the import graph. An arrow A → B means a file in A imports a file in B.

## Module dependency graph

Folders that import across folder boundaries (15 of 19). Self-contained folders are listed below.

```mermaid
flowchart LR
  n_app["app"]
  n_app_tabs["app/(tabs)"]
  n_infra_bin["infra/bin"]
  n_infra_lambda_plan["infra/lambda/plan"]
  n_infra_lib["infra/lib"]
  n_modules_ferry_live["modules/ferry-live"]
  n_src_api["src/api"]
  n_src_components["src/components"]
  n_src_context["src/context"]
  n_src_hooks["src/hooks"]
  n_src_sample["src/sample"]
  n_src_store["src/store"]
  n_src_theme["src/theme"]
  n_src_types["src/types"]
  n_src_utils["src/utils"]
  n_app --> n_src_components
  n_app --> n_src_context
  n_app --> n_src_hooks
  n_app --> n_src_store
  n_app --> n_src_types
  n_app --> n_src_utils
  n_app_tabs --> n_modules_ferry_live
  n_app_tabs --> n_src_components
  n_app_tabs --> n_src_context
  n_app_tabs --> n_src_hooks
  n_app_tabs --> n_src_sample
  n_app_tabs --> n_src_store
  n_app_tabs --> n_src_types
  n_app_tabs --> n_src_utils
  n_infra_bin --> n_infra_lib
  n_infra_lambda_plan --> n_src_api
  n_infra_lambda_plan --> n_src_types
  n_infra_lambda_plan --> n_src_utils
  n_src_api --> n_src_sample
  n_src_api --> n_src_types
  n_src_components --> n_src_context
  n_src_components --> n_src_hooks
  n_src_components --> n_src_sample
  n_src_components --> n_src_store
  n_src_components --> n_src_types
  n_src_components --> n_src_utils
  n_src_context --> n_modules_ferry_live
  n_src_context --> n_src_hooks
  n_src_context --> n_src_sample
  n_src_context --> n_src_theme
  n_src_context --> n_src_utils
  n_src_hooks --> n_modules_ferry_live
  n_src_hooks --> n_src_api
  n_src_hooks --> n_src_context
  n_src_hooks --> n_src_sample
  n_src_hooks --> n_src_store
  n_src_hooks --> n_src_types
  n_src_hooks --> n_src_utils
  n_src_sample --> n_src_api
  n_src_sample --> n_src_store
  n_src_sample --> n_src_types
  n_src_sample --> n_src_utils
  n_src_store --> n_src_sample
  n_src_store --> n_src_types
  n_src_store --> n_src_utils
  n_src_utils --> n_modules_ferry_live
  n_src_utils --> n_src_api
  n_src_utils --> n_src_store
  n_src_utils --> n_src_theme
  n_src_utils --> n_src_types
```

## Standalone modules (4)

Folders with no cross-folder imports — self-contained (e.g. individual Lambdas, scripts, leaf utilities).

- `infra/lambda/api`
- `infra/lambda/collector`
- `infra/lambda/proxy`
- `plugins`

## Cross-refs

- [`INDEX.md`](../INDEX.md)
