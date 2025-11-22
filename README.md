# @rethink-paradigms/ui-labs-standard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/npm/v/@rethink-paradigms/ui-labs-standard)](https://www.npmjs.com/package/@rethink-paradigms/ui-labs-standard)

**Central rulesets, architectural patterns, and adapter templates for the React UI Lab ecosystem.**

This repository serves as the **Source of Truth** for the architectural standards used by React UI Lab projects. It defines how features are structured, how code should be written, and how LLMs (Large Language Models) should interact with the codebase.

## 📖 Table of Contents

- [Why This Project?](#-why-this-project)
- [Directory Structure](#-directory-structure)
- [Usage](#-usage)
- [Rulesets](#-rulesets)
- [Patterns](#-patterns)
- [Adapters](#-adapters)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Why This Project?

In the era of AI-assisted development, maintaining consistency across projects and ensuring LLMs understand your architectural constraints is crucial. This package provides:

1.  **Standardized Architecture**: A strict, feature-sliced architecture definition for React/Next.js apps.
2.  **LLM-Readiness**: Templates and rules that help generate context for AI agents, ensuring they respect project boundaries.
3.  **Code Generation Blueprints**: Patterns that define how common UI elements (forms, lists) should be scaffolded.

## 📂 Directory Structure

```
.
├── adapters/       # Templates for generating LLM IDE configs (cursorrules, etc.)
├── patterns/       # JSON definitions for UI patterns (forms, lists, etc.)
├── rulesets/       # YAML files defining architectural rules and constraints
└── docs/           # Detailed documentation
```

## 📦 Usage

This package is primarily consumed by the **UI Lab CLI** or other tooling to enforce standards.

### Installation

```bash
npm install @rethink-paradigms/ui-labs-standard
# or
pnpm add @rethink-paradigms/ui-labs-standard
```

### Consuming Rulesets

You can import rulesets to validate your project structure or configure your CLI tools.

```javascript
import { readFileSync } from 'fs';
import { join } from 'path';

// Example: Load the React UI Lab v1 ruleset
const rulesetPath = require.resolve('@rethink-paradigms/ui-labs-standard/rulesets/react-ui-lab.v1.yaml');
const ruleset = readFileSync(rulesetPath, 'utf8');
```

## 📏 Rulesets

Rulesets are YAML files that define the laws of the architecture. They specify:
- Folder structures (e.g., `features/`, `shared/`).
- Naming conventions (e.g., `*Service.ts`, `use*`).
- Responsibilities (what a Controller vs. Service should do).
- Restrictions (what files cannot import).

See [docs/rulesets.md](docs/rulesets.md) for more details.

## 🧩 Patterns

Patterns are blueprints for common UI/logic scenarios. They define the files, slots, and structure needed to generate a new component or feature.

- **Form**: A pattern for creating/updating entities.
- **List**: A pattern for displaying collections with filters.

See [docs/patterns.md](docs/patterns.md) for more details.

## 🔌 Adapters

Adapters are templates used to bridge the gap between the rulesets and external tools, primarily LLMs. For example, the `generic-llm.template.md` is used to generate a `project.llm.md` file that instructs an AI agent on how to work within the project.

See [docs/adapters.md](docs/adapters.md) for more details.

## 🤝 Contributing

We welcome contributions! However, because this repo defines standards used by many projects, we have strict versioning rules.

- **DO NOT** modify an existing ruleset version (e.g., `v1.yaml`) in a breaking way.
- **DO** create a new version (e.g., `v2.yaml`) if you need to change the standard significantly.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
