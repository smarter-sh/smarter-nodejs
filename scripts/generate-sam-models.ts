/**
 * Generate the SDK's SAM types from the Smarter Project's committed JSON Schemas.
 *
 * The platform's SAM (Smarter Application Manifest) models are Pydantic models that depend on
 * Django, so the SDK cannot import them. The platform commits each kind's JSON Schema, generated from
 * those models, and an example manifest of each kind, in
 * `smarter/smarter/apps/backoffice/api/v1/contract/sam/`.
 * `scripts/sync-contracts.sh` copies them into `test/data/sam/`. This script:
 *
 * 1. makes each schema tolerant: it drops `additionalProperties: false`, so that a manifest of a
 *    newer platform, with fields this SDK doesn't know, still validates (ADR-004),
 * 2. generates `src/models/sam/<kind>.ts`, an interface `SAM<kind>` and the interfaces of its parts,
 *    with json-schema-to-typescript,
 * 3. writes `src/models/sam/schemas.ts`, the tolerant schemas, which `Manifest.toSam()` validates
 *    with Ajv, and `src/models/sam/index.ts`, which exports every kind's type.
 *
 * The tests check that every kind's example manifest validates against its schema.
 *
 * usage, from the repository root (`make sam-models` runs both):
 *
 *     scripts/sync-contracts.sh ../smarter
 *     node scripts/generate-sam-models.ts
 */

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { compile } from "json-schema-to-typescript";

const ROOT = resolve(import.meta.dirname, "..");
const DATA = join(ROOT, "test", "data", "sam");
const PACKAGE = join(ROOT, "src", "models", "sam");

/** The Smarter Project's documentation site. */
const DOCS_SITE = "https://docs.smarter.sh";

/** The comment that opens a kind's module: what the kind declares, and its documentation page. */
const HEADER = (kind: string, summary: string, docsUrl: string): string => `/**
 * ${summary}
 *
 * See [${kind}](${docsUrl}) in the Smarter documentation.
 */
`;

/**
 * The lines of an indented block, without the indentation that they share.
 *
 * @param block - The block.
 * @returns The same lines, moved to the left.
 */
function dedent(block: string): string {
  const lines = block.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines.filter((line) => line.trim()).map((line) => line.length - line.trimStart().length);
  const shared = Math.min(...indents);
  return lines.map((line) => line.slice(shared)).join("\n");
}

/**
 * A description as TSDoc, which is Markdown. The platform writes its descriptions in reStructuredText.
 *
 * @param text - The description.
 * @returns The same text, with Markdown's code, links and code blocks, and TSDoc's `@deprecated`.
 */
function toMarkdown(text: string): string {
  let deprecated = "";
  // an indented block runs until the next line that starts at the left margin.
  const block = "((?:[ \\t]+\\S.*(?:\\n|$)|[ \\t]*\\n)+)";
  const markdown = text
    .replaceAll("``", "`")
    .replace(new RegExp(`^\\.\\. deprecated:: .*\\n${block}`, "m"), (_match, body: string) => {
      // a block tag comes last in a TSDoc comment.
      deprecated = `\n\n@deprecated ${dedent(body).replace("Deprecated on", "On")}`;
      return "";
    })
    .replace(
      new RegExp(`^\\.\\. code-block:: (\\w+)\\n${block}`, "gm"),
      (_match, language: string, body: string) => `\`\`\`${language}\n${dedent(body)}\n\`\`\`\n\n`,
    )
    .replace(
      new RegExp(`^(.*\\S)::\\n${block}`, "gm"),
      (_match, lead: string, body: string) => `${lead}:\n\n\`\`\`\n${dedent(body)}\n\`\`\`\n\n`,
    )
    .replace(/:doc:`([^`<]+?) *<\/([^`>]+)>`/g, `[$1](${DOCS_SITE}/$2.html)`)
    // a reference to the platform's Python code: its last name is enough.
    .replace(/:[a-z]+:`~?(?:[\w.]+\.)?(\w+)`/g, "`$1`");
  return markdown.trimEnd() + deprecated;
}

/**
 * A copy of a schema that accepts fields it doesn't declare, and names only its definitions.
 *
 * Pydantic gives every property a `title`, from which json-schema-to-typescript would make a type
 * alias per property (`Apiversion`, `Kind`, ...). Only the titles of the root and of `$defs` are kept.
 *
 * @param node - A schema, or any part of one.
 * @param named - True for the root and for the schemas directly in `$defs`, whose titles are kept.
 * @returns The tolerant copy.
 */
function tolerant(node: unknown, named = true): unknown {
  if (Array.isArray(node)) return node.map((item) => tolerant(item, false));
  if (typeof node !== "object" || node === null) return node;
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === "additionalProperties" && value === false) continue;
    if (key === "title" && !named && typeof value === "string") continue;
    // the description says that the kind is deprecated, and until when. This flag would add a second, empty tag.
    if (key === "deprecated" && typeof value === "boolean") continue;
    if (key === "description" && typeof value === "string") {
      result[key] = toMarkdown(value);
      continue;
    }
    if (key === "$defs" && typeof value === "object" && value !== null) {
      result[key] = Object.fromEntries(
        Object.entries(value as Record<string, unknown>).map(([name, definition]) => [
          name,
          tolerant(definition, true),
        ]),
      );
      continue;
    }
    // the values of "properties" are schemas; the property names themselves are kept.
    if (key === "properties" && typeof value === "object" && value !== null) {
      result[key] = Object.fromEntries(
        Object.entries(value as Record<string, unknown>).map(([name, property]) => [name, tolerant(property, false)]),
      );
      continue;
    }
    result[key] = tolerant(value, false);
  }
  return result;
}

/**
 * The module of a kind's type.
 *
 * @param kind - The kind, e.g. `LLMClient`.
 * @returns e.g. `llmclient`.
 */
function moduleName(kind: string): string {
  return kind.toLowerCase();
}

async function main(): Promise<void> {
  const kinds = readdirSync(DATA)
    .filter((name) => name.endsWith(".schema.json"))
    .map((name) => name.split(".")[0] ?? "")
    .sort();
  if (kinds.length === 0) throw new Error(`No schemas in ${DATA}. Run scripts/sync-contracts.sh first.`);

  rmSync(PACKAGE, { recursive: true, force: true });
  mkdirSync(PACKAGE, { recursive: true });

  const schemas: Record<string, unknown> = {};
  for (const kind of kinds) {
    const schema = tolerant(JSON.parse(readFileSync(join(DATA, `${kind}.schema.json`), "utf-8"))) as Record<
      string,
      unknown
    >;
    // the kind's own type is SAM<kind>, whatever the platform's model is called (e.g. SAMStaticPlugin for Plugin).
    schema["title"] = `SAM${kind}`;
    schemas[kind] = schema;
    const summary = String(schema["description"]).split("\n")[0] ?? "";
    const docsUrl = (schema["externalDocs"] as { url: string }).url;
    const code = await compile(schema, `SAM${kind}`, {
      bannerComment: HEADER(kind, summary, docsUrl),
      additionalProperties: true,
      unreachableDefinitions: false,
      strictIndexSignatures: true,
      format: false,
    });
    writeFileSync(join(PACKAGE, `${moduleName(kind)}.ts`), code);
    console.log(`generated src/models/sam/${moduleName(kind)}.ts`);
  }

  writeFileSync(
    join(PACKAGE, "schemas.ts"),
    `/**
 * The tolerant JSON Schema of every SAM kind: the platform's schema without \`additionalProperties: false\`.
 *
 * Do not edit: run \`make sam-models\`.
 */

/** The JSON Schema of each kind, by its manifest \`kind\`. */
export const SAM_SCHEMAS: Readonly<Record<string, object>> = ${JSON.stringify(schemas)};
`,
  );

  const imports = kinds.map((kind) => `import type { SAM${kind} } from "./${moduleName(kind)}.ts";`).join("\n");
  const exports = kinds.map((kind) => `export type { SAM${kind} } from "./${moduleName(kind)}.ts";`).join("\n");
  const map = kinds.map((kind) => `  ${kind}: SAM${kind};`).join("\n");
  writeFileSync(
    join(PACKAGE, "index.ts"),
    `/**
 * Typed models of every SAM (Smarter Application Manifest) kind, generated from the Smarter Project's JSON Schemas.
 *
 * Each type describes a complete manifest of its kind: \`apiVersion\`, \`kind\`, \`metadata\`, \`spec\`
 * and the read-only \`status\`. Use them to build manifests in code, with your editor's completion, or
 * to read a described manifest with typed fields:
 *
 * @example
 * \`\`\`ts
 * const manifest = await client.guardrails.describe("pii_redactor");
 * const guardrail = manifest.toSam("Guardrail");     // a SAMGuardrail
 * console.log(guardrail.spec.config.action);
 * \`\`\`
 *
 * The types keep fields that they don't declare, so that a manifest of a newer platform still
 * validates. The platform's own models also enforce business rules that a JSON Schema can't express:
 * validate a manifest with \`client.manifests.validate()\` before you rely on it.
 *
 * Do not edit: run \`make sam-models\`.
 */

${imports}

${exports}
export { SAM_SCHEMAS } from "./schemas.ts";

/** The type of each kind, by its manifest \`kind\`. */
export interface SAMKinds {
${map}
}

/** A manifest kind that the SDK has a type of. */
export type SAMKind = keyof SAMKinds;

/** Every kind that the SDK has a type of. */
export const SAM_KINDS: readonly SAMKind[] = ${JSON.stringify(kinds)};
`,
  );
}

await main();
