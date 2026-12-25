import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Cold Wasmtime Cranelift AOT compilation on CI runners can exceed Vitest's 5s default.
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
