#!/usr/bin/env node
/*
  scripts/validate.js
  - Validates JSON patterns in `patterns/` against `patterns/feature-spec.schema.json` using AJV
  - Performs basic checks on ruleset YAML files in `rulesets/` (presence of `id` and `version`)
  - Exits with non-zero on validation errors
*/
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Ajv from 'ajv';
import yaml from 'js-yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

function fail(msg) {
  console.error(msg);
  process.exitCode = 1;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function listFiles(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith(ext)).map(f => path.join(dir, f));
}

async function validatePatterns() {
  const patternsDir = path.join(repoRoot, 'patterns');
  const schemaPath = path.join(patternsDir, 'feature-spec.schema.json');
  if (!fs.existsSync(schemaPath)) {
    console.warn('patterns feature-spec.schema.json not found; skipping pattern validation');
    return true;
  }

  const schema = readJson(schemaPath);
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);

  const files = listFiles(patternsDir, '.json').filter(p => !p.endsWith('feature-spec.schema.json'));
  let ok = true;
  for (const file of files) {
    try {
      const data = readJson(file);
      const valid = validate(data);
      if (!valid) {
        ok = false;
        console.error('Pattern validation failed for', file);
        console.error(validate.errors);
      } else {
        console.log('Pattern OK:', path.relative(repoRoot, file));
      }
    } catch (err) {
      ok = false;
      console.error('Failed to parse pattern', file, err.message);
    }
  }
  return ok;
}

function validateRulesets() {
  const rulesetsDir = path.join(repoRoot, 'rulesets');
  if (!fs.existsSync(rulesetsDir)) {
    console.warn('No rulesets directory found; skipping ruleset validation');
    return true;
  }
  const files = listFiles(rulesetsDir, '.yaml').concat(listFiles(rulesetsDir, '.yml'));
  let ok = true;
  for (const file of files) {
    try {
      const raw = fs.readFileSync(file, 'utf8');
      const doc = yaml.load(raw);
      if (!doc || typeof doc !== 'object') {
        ok = false;
        console.error('Ruleset not a YAML object:', file);
        continue;
      }
      if (!doc.id || typeof doc.id !== 'string') {
        ok = false;
        console.error('Ruleset missing `id` string:', file);
      }
      if (!doc.version || typeof doc.version !== 'string') {
        ok = false;
        console.error('Ruleset missing `version` string:', file);
      }
      // Basic structural hints
      if (!doc.structure || typeof doc.structure !== 'object') {
        console.warn('Ruleset missing or malformed `structure` (recommended):', file);
      }
      if (!doc.rules || typeof doc.rules !== 'object') {
        console.warn('Ruleset missing or malformed `rules` (recommended):', file);
      }
      if (ok) console.log('Ruleset OK:', path.relative(repoRoot, file));
    } catch (err) {
      ok = false;
      console.error('Failed to parse ruleset', file, err.message);
    }
  }
  return ok;
}

async function main() {
  console.log('Running validation...');
  const patternsOk = await validatePatterns();
  const rulesetsOk = validateRulesets();

  if (!patternsOk || !rulesetsOk) {
    fail('\nValidation failed. See errors above.');
  }
  console.log('\nAll validations passed.');
}

main().catch(err => {
  console.error('Unexpected validation error:', err);
  process.exitCode = 1;
});
