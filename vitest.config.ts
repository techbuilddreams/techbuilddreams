import { defineConfig } from 'vitest/config';
import path from 'node:path';

// .ts AND .tsx from day one: components are rendered to static markup with
// react-dom/server, so no DOM environment is needed.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'app/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
});
