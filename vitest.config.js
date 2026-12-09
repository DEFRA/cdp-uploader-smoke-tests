import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
    include: ['src/**/*.test.js'],
    setupFiles: ['allure-vitest/setup'],
    reporters: [
      'verbose',
      [
        'allure-vitest/reporter',
        {
          resultsDir: 'allure-results'
        }
      ]
    ],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['text', 'lcov'],
      include: ['src/**/*.js'],
      exclude: ['**/*.test.js', '**/*.spec.js', 'coverage', 'node_modules']
    }
  }
})
