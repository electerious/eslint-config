import js from '@eslint/js'
import nodeTestPlugin from 'eslint-node-test'
import { flatConfigs as importPluginFlatConfigs } from 'eslint-plugin-import-x'
import { configs as jsdocConfigs } from 'eslint-plugin-jsdoc'
import unicornPlugin from 'eslint-plugin-unicorn'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['**/.agents/*', '**/dist/*', '**/coverage/*', '**/node_modules/*']),
  js.configs.recommended,
  jsdocConfigs['flat/recommended'],
  unicornPlugin.configs.recommended,
  importPluginFlatConfigs.recommended,
  nodeTestPlugin.configs.recommended,
  {
    languageOptions: {
      sourceType: 'module',
      globals: globals.nodeBuiltin,
    },
    rules: {
      'camelcase': [
        2,
        {
          properties: 'never',
        },
      ],
      'capitalized-comments': [
        2,
        'always',
        {
          ignoreConsecutiveComments: true,
        },
      ],
      'default-case-last': 2,
      'default-case': 2,
      'eqeqeq': [
        2,
        'always',
        {
          null: 'ignore',
        },
      ],
      'func-style': 2,
      'grouped-accessor-pairs': [2, 'getBeforeSet'],
      'new-cap': [
        2,
        {
          properties: false,
        },
      ],
      'no-array-constructor': 2,
      'no-caller': 2,
      'no-constructor-return': 2,
      'no-useless-assignment': 2,
      'no-eval': 2,
      'no-extend-native': 2,
      'no-implicit-coercion': 2,
      'no-implied-eval': 2,
      'no-labels': 2,
      'no-lone-blocks': 2,
      'no-lonely-if': 2,
      'no-multi-str': 2,
      'no-nested-ternary': 2,
      'no-object-constructor': 2,
      'no-new-wrappers': 2,
      'no-proto': 2,
      'no-return-await': 2,
      'no-script-url': 2,
      'no-self-compare': 2,
      'no-sequences': 2,
      'no-undef-init': 2,
      'no-unneeded-ternary': 2,
      'no-useless-call': 2,
      'no-var': 2,
      'no-void': 2,
      'no-restricted-imports': [
        2,
        {
          name: 'node:assert',
          message: "Please use 'node:assert/strict' instead.",
        },
      ],
      'no-restricted-properties': [
        2,
        {
          object: 'assert',
          property: 'strictEqual',
          message:
            "Use 'assert.equal' instead as this method shorter and an alias to the strict method when using the strict assert module as enforced by another rule.",
        },
        {
          object: 'assert',
          property: 'notStrictEqual',
          message:
            "Use 'assert.notEqual' instead as this method shorter and an alias to the strict method when using the strict assert module as enforced by another rule.",
        },
        {
          object: 'assert',
          property: 'deepStrictEqual',
          message:
            "Use 'assert.deepEqual' instead as this method shorter and an alias to the strict method when using the strict assert module as enforced by another rule.",
        },
        {
          object: 'assert',
          property: 'notDeepStrictEqual',
          message:
            "Use 'assert.notDeepEqual' instead as this method shorter and an alias to the strict method when using the strict assert module as enforced by another rule.",
        },
      ],
      'one-var': [2, 'never'],
      'prefer-const': 2,
      'require-await': 2,
      'object-shorthand': [2, 'always'],
    },
  },
  {
    rules: {
      'unicorn/prefer-import-meta-properties': 2,
      'unicorn/consistent-destructuring': 2,
      'unicorn/no-unused-properties': 2,
      'unicorn/numeric-separators-style': [
        2,
        {
          onlyIfContainsSeparator: true,
        },
      ],
      'unicorn/name-replacements': [
        2,
        {
          extendDefaultReplacements: false,
          replacements: {
            arr: {
              array: true,
            },
            attr: {
              attribute: true,
            },
            attrs: {
              attributes: true,
            },
            bool: {
              boolean: true,
            },
            btn: {
              button: true,
            },
            buf: {
              buffer: true,
            },
            cb: {
              callback: true,
            },
            char: {
              character: true,
            },
            cmd: {
              command: true,
            },
            conf: {
              config: true,
            },
            ctx: {
              context: true,
            },
            curr: {
              current: true,
            },
            dest: {
              destination: true,
            },
            doc: {
              document: true,
            },
            e: {
              event: true,
            },
            el: {
              element: true,
            },
            err: {
              error: true,
            },
            ev: {
              event: true,
            },
            evt: {
              event: true,
            },
            i: {
              index: true,
            },
            idx: {
              index: true,
            },
            len: {
              length: true,
            },
            msg: {
              message: true,
            },
            num: {
              number: true,
            },
            opt: {
              option: true,
            },
            opts: {
              options: true,
            },
            pos: {
              position: true,
            },
            prev: {
              previous: true,
            },
            prop: {
              property: true,
            },
            param: {
              parameter: true,
            },
            params: {
              parameters: true,
            },
            req: {
              request: true,
            },
            res: {
              response: true,
            },
            sep: {
              separator: true,
            },
            str: {
              string: true,
            },
            tmp: {
              temporary: true,
            },
            val: {
              value: true,
            },
          },
        },
      ],
      'unicorn/consistent-boolean-name': 0,
      'unicorn/default-export-style': 0,
      'unicorn/max-nested-calls': 0,
      'unicorn/no-array-callback-reference': 0,
      'unicorn/no-array-reduce': 0,
      'unicorn/no-asterisk-prefix-in-documentation-comments': 0,
      'unicorn/no-declarations-before-early-exit': 0,
      'unicorn/no-null': 0,
      'unicorn/no-process-exit': 0,
      'unicorn/no-this-outside-of-class': 0,
      'unicorn/no-top-level-assignment-in-function': 0,
      'unicorn/no-top-level-side-effects': 0,
      'unicorn/no-unnecessary-global-this': 0,
      'unicorn/no-unreadable-new-expression': 0,
      'unicorn/prefer-await': 0,
      'unicorn/prefer-early-return': 0,
    },
  },
  {
    rules: {
      'import-x/no-deprecated': 2,
      'import-x/no-empty-named-blocks': 2,
      'import-x/no-extraneous-dependencies': 2,
      'import-x/no-mutable-exports': 2,
      'import-x/no-named-as-default': 2,
      'import-x/no-named-as-default-member': 2,
      'import-x/no-amd': 2,
      'import-x/no-commonjs': 2,
      'import-x/unambiguous': 2,
      'import-x/no-absolute-path': 2,
      'import-x/no-dynamic-require': 2,
      'import-x/no-relative-packages': 2,
      'import-x/no-restricted-paths': 2,
      'import-x/no-self-import': 2,
      'import-x/no-useless-path-segments': 2,
      'import-x/no-webpack-loader-syntax': 2,
      'import-x/consistent-type-specifier-style': 2,
      'import-x/dynamic-import-chunkname': 2,
      'import-x/extensions': [2, 'ignorePackages'],
      'import-x/first': 2,
      'import-x/imports-first': 2,
      'import-x/newline-after-import': 2,
      'import-x/no-duplicates': 2,
      'import-x/no-named-default': 2,
      // Don't enable this rule as it takes a lot of time to compute
      // 'import-x/no-cycle': 1,
    },
  },
  {
    rules: {
      'jsdoc/require-jsdoc': 0,
      'jsdoc/tag-lines': [2, 'any', { startLines: 1 }],
      'jsdoc/reject-any-type': 0,
      'jsdoc/reject-function-type': 0,
    },
  },
  {
    rules: {
      'node-test/no-import-test-files': 0,
    },
  },
])
