# Rulesets Documentation

Rulesets are the core of the `@rethink-paradigms/ui-labs-standard` package. They define the "physics" of a project—where files go, how they are named, and what they are allowed to do.

## Schema Overview

A ruleset is a YAML file that typically contains the following sections:

### `id` and `version`
Uniquely identifies the ruleset.
```yaml
id: react-ui-lab
version: 1.0.0
```

### `defaults`
Sets baseline expectations for the environment.
```yaml
defaults:
  nodeVersion: "20"
  packageManager: "pnpm"
```

### `structure`
Defines the directory layout of the application.
- **Root paths**: Where features, shared code, and docs live.
- **Feature subdirs**: The standard internal structure of a feature (e.g., `ui`, `state`, `services`).
- **Shared subdirs**: The organization of the shared layer.
- **Files**: Standard filenames for configuration and documentation.

### `rules`
Defines architectural constraints and responsibilities for specific types of code.
- **Naming**: Enforces conventions like `*Service.ts` or `use*` hooks.
- **Responsibilities**: Explicitly lists what a layer (e.g., Controllers, Services) *must* do and *must not* do. This is critical for LLM context generation.

### `promotion`
Defines the rules for moving code from a "Feature" (local scope) to "Shared" (global scope).
- **Threshold**: How many features must use a component before it is promoted.
- **Constraints**: Who is allowed to perform the promotion (e.g., humans only, or agents with review).

### `llm`
Configuration specific to Large Language Model interactions.
- **Annotations**: JSDoc tags that agents should look for (e.g., `@domain`).
- **Rules**: Textual instructions injected into the LLM's system prompt.

## Available Rulesets

### `react-ui-lab.v1.yaml`
The standard configuration for Feature-Sliced React/Next.js applications. It enforces a strict separation between:
- **UI (Components)**: Pure rendering.
- **Controllers**: Event handling and wiring.
- **Services**: Data fetching and business logic.
- **Models**: Type definitions.
