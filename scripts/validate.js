const fs = require("node:fs");
const path = require("node:path");
const Ajv = require("ajv");
const { globSync } = require("glob");
const { parseDocument } = require("yaml");

const rootDir = path.resolve(__dirname, "..");
const schemaPath = path.join(rootDir, "schema", "mechanical-design.schema.json");
const targetPatterns = [
  "examples/*.yaml",
  "templates/design-spec.yaml",
  "case-studies/*.normalized.yaml"
];

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function loadYaml(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const doc = parseDocument(source, { prettyErrors: true });

  if (doc.errors.length > 0) {
    const messages = doc.errors.map((error) => `  - ${error.message}`).join("\n");
    throw new Error(`YAML parse error:\n${messages}`);
  }

  return doc.toJSON();
}

function formatAjvError(error) {
  const location = error.instancePath || "(root)";
  const detail = error.params ? ` ${JSON.stringify(error.params)}` : "";
  return `  - ${location}: ${error.message}${detail}`;
}

function main() {
  const schema = loadJson(schemaPath);
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);

  const files = [
    ...new Set(
      targetPatterns.flatMap((pattern) =>
        globSync(pattern, {
          cwd: rootDir,
          nodir: true,
          windowsPathsNoEscape: true
        })
      )
    )
  ].sort();

  if (files.length === 0) {
    console.error("No YAML files found for validation.");
    process.exitCode = 1;
    return;
  }

  let hasError = false;

  for (const relativePath of files) {
    const absolutePath = path.join(rootDir, relativePath);

    try {
      const data = loadYaml(absolutePath);
      const ok = validate(data);

      if (ok) {
        console.log(`OK   ${relativePath}`);
        continue;
      }

      hasError = true;
      console.error(`FAIL ${relativePath}`);
      for (const error of validate.errors || []) {
        console.error(formatAjvError(error));
      }
    } catch (error) {
      hasError = true;
      console.error(`FAIL ${relativePath}`);
      console.error(error.message);
    }
  }

  if (hasError) {
    process.exitCode = 1;
  }
}

main();
