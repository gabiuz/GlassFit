// QAD test distribution matrix (Unit Testing layer): Vitest runner with v8
// statement coverage. Existing suites import from "node:test"; the alias below
// maps them onto Vitest so they also keep working with `tsx --test`.
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^node:test$/, replacement: fromRoot("./tests/vitest/nodeTestShim.ts") },
      { find: /^@\//, replacement: `${fromRoot("./src")}/` },
    ],
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.d.ts"],
      reporter: ["text-summary", "html", "json-summary"],
      reportsDirectory: "coverage",
      reportOnFailure: true,
    },
  },
});
