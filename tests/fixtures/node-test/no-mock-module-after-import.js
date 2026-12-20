import test from 'node:test'

// Dynamic imports require a webpack comment that conflicts with the configured capitalization rule.
test('registers a module mock before loading the module', (t) => {
  const mock = t.mock.module('node:fs', { namedExports: { readFile: () => 'mock' } })
  t.assert.ok(mock)
})
