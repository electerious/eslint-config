# ESLint configuration

[![Test](https://github.com/electerious/eslint-config/actions/workflows/test.yml/badge.svg)](https://github.com/electerious/eslint-config/actions/workflows/test.yml)

Shareable ESLint configuration for my personal projects.

## Install

Install this package and `eslint`. Necessary plugins are already included.

```bash
npm install --save-dev eslint @electerious/eslint-config
```

## Usage

### Default

Create a file named `eslint.config.js` with following contents in the root folder of your project:

```js
export { default } from '@electerious/eslint-config'
```

That's it! You can override the settings by editing the `eslint.config.js` file.

### React

If you're using React, create a file named `eslint.config.js` with following contents in the root folder of your project:

```js
export { default } from '@electerious/eslint-config/react'
```

The React configuration extends the default configuration with JSX support, browser globals and the recommended React and React Hooks rules.

## Development

Run `npm test` after updating dependencies. The JavaScript examples in `tests/fixtures` document code accepted by the current default configuration, with one example per active rule. ESLint checks every example and fails on errors and warnings. The examples are linted as source code and are never executed by the test runner.

The test runner also compares the active default and React-specific rules, their severity levels and options against snapshots. If a dependency update changes the active rules, review the differences and add an example for each newly enabled default rule. Examples for rules that require unsupported syntax (such as TypeScript or decorators) use the closest valid JavaScript construct. This also applies to dynamic import chunk names, which conflict with the current comment capitalization rule, and the JSDoc `@next` tag, which is currently rejected by tag name validation.

Once an intentional configuration change and its examples have been reviewed, regenerate the snapshot and verify the tests:

```bash
node --test --test-update-snapshots "tests/*.test.js"
npm test
```
