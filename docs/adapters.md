# Adapters Documentation

Adapters are templates that bridge the gap between our abstract `rulesets` and the concrete configuration files required by external tools—most notably, Large Language Models (LLMs) and IDEs.

## Purpose

A raw YAML ruleset is excellent for machine parsing, but not always the most token-efficient or readable format for an LLM system prompt. Adapters allow us to transform the ruleset data into a specialized format (usually Markdown) that an Agent can digest easily.

## Structure

Adapters are typically Handlebars or similar template files located in `adapters/`.

### `generic-llm.template.md`

This is the standard template used to generate `project.llm.md` files in consuming projects.

**Key Features:**
- **Dynamic Variable Injection**: Places structure paths (e.g., `{{structure.featuresDir}}`) directly into the text.
- **Rule Iteration**: Loops through the `llm.rules` defined in the ruleset and lists them as bullet points.
- **Context Awareness**: Reminds the agent which specific version of the ruleset is active.

## Usage

When the `ui-lab sync-rules` command is run in a consuming project:
1.  The CLI reads the active ruleset (e.g., `react-ui-lab.v1.yaml`).
2.  It loads the `generic-llm.template.md`.
3.  It compiles the template using the ruleset data.
4.  It writes the output to `apps/web/llm/project.llm.md` (or the configured location).

This ensures that the AI agent always has the most up-to-date understanding of the project's architectural constraints.
