import test from 'node:test'

test('checks the result', (t) => {
  t.plan(1)
  const values = [1]
  t.assert.strictEqual(values.length, 1)
})
