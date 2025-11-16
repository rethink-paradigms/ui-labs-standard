# YagSens UI Lab Standards – Design Overview

This repo/package holds the **canonical, versioned rulesets and patterns** for
YagSens frontend architectures.

- Rulesets live in `rulesets/*.yaml` (e.g. `react-ui-lab.v1.yaml`).
- Reusable UI patterns live in `patterns/*.json`.
- LLM adapter templates live in `adapters/*`.

The CLI (`@yagsens/ui-lab-cli`) must treat this package as **read-only source of truth**.

When changing rules:

- Do not edit existing versions in-place.
- Add a new version file (e.g. `react-ui-lab.v2.yaml`).
- Document breaking changes in a changelog or docs.
