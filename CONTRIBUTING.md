# Contributing to UI Labs Standard

Thank you for your interest in contributing to `@rethink-paradigms/ui-labs-standard`! This repository holds the central architectural definitions for our ecosystem, so changes here have a ripple effect on all consuming projects.

## 🚫 The Golden Rule: Immutability of Released Standards

To prevent breaking existing projects that rely on specific versions of our rulesets:

**Do not modify an existing ruleset file (e.g., `rulesets/react-ui-lab.v1.yaml`) in a way that changes its semantic meaning or breaks backward compatibility.**

### How to Introduce Changes

1.  **Non-breaking additions**: You may add new patterns or clarify descriptions in existing rulesets if it strictly does not break existing tooling.
2.  **Breaking changes / New Standards**:
    - Create a **new** versioned file.
    - Example: Copy `rulesets/react-ui-lab.v1.yaml` to `rulesets/react-ui-lab.v2.yaml`.
    - Apply your changes to the new file.
    - Keep the old file intact.

## 📂 Repository Structure

- **`rulesets/`**: Contains versioned YAML configuration files defining architecture rules.
- **`patterns/`**: Contains JSON definitions for UI/Code generation patterns.
- **`adapters/`**: Contains Markdown/Template files for generating LLM context.

## 🚀 Pull Request Process

1.  **Fork** the repository and create your branch from `main`.
2.  If you've added code that should be tested, add tests.
3.  Ensure your changes generally follow the existing coding style.
4.  Update the documentation in `docs/` if you are introducing new concepts.
5.  Issue that pull request!

## 🤖 LLM Agent Guidelines

If you are an AI agent working on this repo, verify:
1.  You are not overwriting an existing ruleset with breaking changes.
2.  You have read `llm/project.llm.md` for specific context on this project.

## 📝 License

By contributing, you agree that your contributions will be licensed under its MIT License.
