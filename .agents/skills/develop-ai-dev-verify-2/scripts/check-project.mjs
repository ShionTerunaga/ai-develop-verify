#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "..");
const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

function printUsage() {
    console.log(`Usage: check-project.mjs [options]

Run repository checks in a deterministic order.

Options:
  --fix           Format files and apply lint fixes before validation
  --build         Run the Next.js production build after tests
  --coverage      Run the full test suite with coverage
  --test <path>   Run one test file instead of the full test suite
  --skip-audit    Skip the repository convention audit
  -h, --help      Show this help`);
}

function parseArguments(argumentsList) {
    const options = {
        fix: false,
        build: false,
        coverage: false,
        testPath: undefined,
        audit: true
    };

    for (let index = 0; index < argumentsList.length; index += 1) {
        const argument = argumentsList[index];

        switch (argument) {
            case "--fix":
                options.fix = true;
                break;
            case "--build":
                options.build = true;
                break;
            case "--coverage":
                options.coverage = true;
                break;
            case "--skip-audit":
                options.audit = false;
                break;
            case "--test": {
                const testPath = argumentsList[index + 1];

                if (!testPath || testPath.startsWith("--")) {
                    throw new Error("--test requires a path.");
                }

                options.testPath = testPath;
                index += 1;
                break;
            }
            case "-h":
            case "--help":
                printUsage();
                process.exit(0);
                break;
            default:
                throw new Error(`Unknown option: ${argument}`);
        }
    }

    if (options.coverage && options.testPath) {
        throw new Error("Use either --coverage or --test, not both.");
    }

    return options;
}

function run(label, command, commandArguments) {
    console.log(`\n==> ${label}`);

    const result = spawnSync(command, commandArguments, {
        cwd: repositoryRoot,
        stdio: "inherit"
    });

    if (result.error) {
        console.error(`${command} could not be started: ${result.error.message}`);
        process.exit(1);
    }

    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

let options;

try {
    options = parseArguments(process.argv.slice(2));
} catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    printUsage();
    process.exit(2);
}

const steps = [];

if (options.audit) {
    steps.push([
        "Audit repository conventions",
        "python3",
        [resolve(scriptDirectory, "audit-project.py"), "--root", repositoryRoot]
    ]);
}

if (options.fix) {
    steps.push(["Format files", pnpm, ["run", "format"]]);
    steps.push(["Apply lint fixes", pnpm, ["run", "lint:fix"]]);
} else {
    steps.push(["Check formatting", pnpm, ["run", "format:check"]]);
    steps.push(["Lint source", pnpm, ["run", "lint"]]);
}

steps.push(["Type-check source", pnpm, ["run", "typecheck"]]);

if (options.testPath) {
    steps.push([
        `Run focused test: ${options.testPath}`,
        pnpm,
        ["--dir", "app", "test", "--", options.testPath]
    ]);
} else if (options.coverage) {
    steps.push(["Run tests with coverage", pnpm, ["run", "test:coverage"]]);
} else {
    steps.push(["Run tests", pnpm, ["run", "test"]]);
}

if (options.build) {
    steps.push(["Build Next.js application", pnpm, ["run", "build"]]);
}

for (const [label, command, commandArguments] of steps) {
    run(label, command, commandArguments);
}

console.log("\nAll requested checks passed.");
