import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  test: {
    // Entorno de navegador simulado para componentes React
    environment: 'jsdom',

    // Configuración global para @testing-library
    globals: true,

    // Archivo de setup que carga los matchers de jest-dom
    setupFiles: './src/test-setup.js',

    // Buscar tests en src/
    include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'],

    // Mapeo de paths (mismo que vite.config.ts si tuviera aliases)
    // Por ahora sin aliases, usamos rutas relativas

    // ─── Coverage ──────────────────────────────────
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{js,jsx}'],
      exclude: [
        'src/main.jsx',        // punto de entrada, no se testea
        'src/test-setup.js',   // setup de tests
        'src/__tests__/**',    // los tests mismos
      ],
    },
  },
})
