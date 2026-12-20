import { ESLint } from 'eslint'
import { existsSync } from 'node:fs'
import test from 'node:test'

const eslint = new ESLint()
const { rules } = await eslint.calculateConfigForFile('tests/fixtures/eslint/camelcase.js')

const activeRules = Object.fromEntries(
  Object.entries(rules)
    .filter(([, [severity]]) => severity > 0)
    .toSorted(([left], [right]) => left.localeCompare(right, 'en')),
)

test('active ESLint rules and options match the snapshot', (t) => {
  t.assert.snapshot(activeRules)
})

test('every active ESLint rule has an example', (t) => {
  const missing = Object.keys(activeRules).filter((rule) => {
    const name = rule.includes('/') ? rule : `eslint/${rule}`
    const file = new URL(`fixtures/${name}.js`, import.meta.url)
    const exampleFile = new URL(`fixtures/${name}/example.js`, import.meta.url)

    return !existsSync(file) && !existsSync(exampleFile)
  })

  t.assert.deepStrictEqual(missing, [])
})
