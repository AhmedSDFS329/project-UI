import { fileURLToPath } from 'node:url'
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.js'

const modules = (name) => fileURLToPath(new URL(`./node_modules/${name}`, import.meta.url))

// Tests live in the repo-level /tests folder (see project requirements), so
// bare imports from there are pointed at frontend/node_modules.
export default mergeConfig(
  viteConfig,
  defineConfig({
    resolve: {
      alias: [
        { find: /^(react|react-dom|react-router-dom|@testing-library\/(react|user-event|jest-dom)|vitest)(\/.*)?$/, replacement: `${modules('$1')}$3` },
      ],
    },
    server: { fs: { allow: ['..'] } },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['../tests/setup.js'],
      include: ['../tests/**/*.test.{js,jsx}'],
      css: false,
    },
  })
)
