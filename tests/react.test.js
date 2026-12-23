import { ESLint } from 'eslint'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import reactConfig from '../src/react.js'

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: reactConfig })
const { rules } = await eslint.calculateConfigForFile('example.jsx')
const activeRules = Object.fromEntries(
  Object.entries(rules)
    .filter(
      ([name, [severity]]) => severity > 0 && (name.startsWith('@eslint-react/') || name.startsWith('react-hooks/')),
    )
    .toSorted(([left], [right]) => left.localeCompare(right, 'en')),
)

const lint = async (fixture, extension = 'jsx') => {
  const code = await readFile(new URL(`react-fixtures/${fixture}.jsx`, import.meta.url), 'utf8')
  const [result] = await eslint.lintText(code, { filePath: `example.${extension}` })
  return result.messages.map((message) => message.ruleId)
}

test('active React rules and options match the snapshot', (t) => {
  t.assert.snapshot(activeRules)
})

test('recommended React and React Hooks rules do not overlap', (t) => {
  const duplicates = Object.keys(activeRules).filter(
    (rule) =>
      rule.startsWith('@eslint-react/') && Object.hasOwn(activeRules, rule.replace('@eslint-react/', 'react-hooks/')),
  )
  t.assert.deepStrictEqual(duplicates, [])
})

test('accepts React components with JSX and browser globals', async (t) => {
  t.assert.deepStrictEqual(await lint('valid', 'js'), [])
  t.assert.deepStrictEqual(await lint('valid'), [])
})

test('reports missing JSX keys and undefined identifiers', async (t) => {
  t.assert.deepStrictEqual(await lint('missing-key'), ['@eslint-react/no-missing-key'])
  t.assert.deepStrictEqual(await lint('undefined-identifier'), ['no-undef'])
})

test('checks hook order and dependencies once', async (t) => {
  t.assert.deepStrictEqual(await lint('conditional-hook'), ['react-hooks/rules-of-hooks'])
  t.assert.deepStrictEqual(await lint('missing-dependency'), ['react-hooks/exhaustive-deps'])
})

test('checks prop immutability and ref access during render', async (t) => {
  t.assert.deepStrictEqual(await lint('mutating-props'), ['react-hooks/immutability'])
  t.assert.deepStrictEqual(await lint('reading-ref'), ['react-hooks/refs'])
})
