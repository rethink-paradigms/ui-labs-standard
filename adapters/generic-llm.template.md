# Project LLM Guide

This project uses the **{{ruleset.id}}@{{ruleset.version}}** ruleset.

- Features live in: {{structure.featuresDir}}
- Shared modules live in: {{structure.sharedDir}}
- LLM configs live in: {{structure.llmDir}}

Follow these rules:
- {{#each llm.rules}}
- {{this}}
- {{/each}}
