import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: process.env.VITEST
    ? {
        alias: {
          'lucide-react': 'lucide-react/dist/cjs/lucide-react.js',
        },
      }
    : undefined,
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('hanzi-writer')) return 'vendor-hanzi';
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('/src/data/vocab/')) return 'data-hsk3-vocab';
          if (id.includes('/src/data/exams')) return 'data-exams';
          if (id.includes('/src/data/grammar')) return 'data-grammar';
          if (id.includes('/src/data/dialogues')) return 'data-dialogues';
          if (id.includes('/src/data/placementBank') || id.includes('/src/data/beginnerData')) {
            return 'data-onboarding';
          }
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: true,
      },
    },
    testTimeout: 60000,
    hookTimeout: 60000,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
