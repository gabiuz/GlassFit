// QAD test distribution matrix (Unit Testing layer): lets Vitest run the existing
// node:test suites unchanged. Vitest resolves "node:test" imports to this module
// (see vitest.config.mts), so the same files still run under `tsx --test`.
import { afterAll, afterEach, beforeAll, beforeEach, describe, it, test } from "vitest";

export { afterEach, beforeEach, describe, it, test };
export const before = beforeAll;
export const after = afterAll;

export default test;
