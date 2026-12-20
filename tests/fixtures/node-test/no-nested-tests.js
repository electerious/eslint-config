import test from 'node:test'

test('checks one value', (t) => {
  const values = [1]
  t.assert.strictEqual(values.length, 1)
})
test('checks two values', (t) => {
  const values = [1, 2]
  t.assert.strictEqual(values.length, 2)
})
