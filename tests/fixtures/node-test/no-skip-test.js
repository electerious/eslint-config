import test from 'node:test'

test('checks the result', (t) => {
  const values = [1, 2, 3]
  t.assert.strictEqual(values.length, 3)
})
