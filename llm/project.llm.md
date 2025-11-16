# LLM Guide – YagSens UI Lab Standards

You are modifying the **standards** package.

- This package defines architectural rules and patterns.
- The CLI and projects are consumers of these rules; they should not override them.

Rules:

- Do not modify an existing ruleset version in a breaking way.
- To introduce changes:
  - Add a new versioned file, e.g. `react-ui-lab.v2.yaml`.
  - Keep older versions intact for existing projects.
- Keep structure consistent:
  - `rulesets/` → ruleset YAMLs
  - `patterns/` → pattern definitions
  - `adapters/` → templates for generating LLM IDE config (`project.llm.md`, cursorrules, etc.)
