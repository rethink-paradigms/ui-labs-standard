# Patterns Documentation

Patterns are declarative blueprints used for scaffolding new code. They allow the CLI (and LLMs) to generate high-quality, standardized starting points for common UI and logic scenarios.

## Pattern Structure

Patterns are defined in JSON and live in the `patterns/` directory.

### Common Fields

- `name`: Unique identifier for the pattern (e.g., `form`, `list`).
- `description`: Human-readable explanation of what the pattern does.
- `slots`: Customizable parameters that the user (or agent) must provide when generating the pattern.

## Example: The Form Pattern

The `form` pattern is used to generate a page for creating or updating an entity.

```json
{
  "name": "form",
  "description": "Standard form page for creating/updating a single entity.",
  "slots": ["modelName", "fields"]
}
```

When a tool uses this pattern, it might ask for:
- `modelName`: The name of the entity (e.g., `User`).
- `fields`: A list of fields to include in the form (e.g., `email`, `password`).

Based on the ruleset, this pattern would then generate multiple files:
1.  `UserPage.tsx` (Layout)
2.  `UserForm.tsx` (UI Component)
3.  `UserPage.controller.ts` (Logic)
4.  `userService.ts` (Data fetching)

## Extending Patterns

New patterns can be added to the `patterns/` directory. When adding a pattern, consider:
1.  What minimal input (`slots`) is required?
2.  Does it align with the architectural layers (UI, Controller, Service)?
