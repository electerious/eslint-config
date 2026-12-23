import reactPlugin from '@eslint-react/eslint-plugin'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import index from './index.js'

export default defineConfig([
  ...index,
  { files: ['**/*.jsx'] },
  reactPlugin.configs.recommended,
  reactHooksPlugin.configs.flat.recommended,
  {
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // Use the official React Hooks rules for checks provided by both plugins.
      '@eslint-react/error-boundaries': 0,
      '@eslint-react/exhaustive-deps': 0,
      '@eslint-react/purity': 0,
      '@eslint-react/rules-of-hooks': 0,
      '@eslint-react/set-state-in-effect': 0,
      '@eslint-react/set-state-in-render': 0,
      '@eslint-react/static-components': 0,
      '@eslint-react/unsupported-syntax': 0,
      '@eslint-react/use-memo': 0,
    },
  },
])
