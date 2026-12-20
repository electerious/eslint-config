import test from 'node:test'

test('uses a timeout for an individual test', { timeout: 1000 }, (t) => {
  const values = [1, 2]
  t.assert.strictEqual(values.length, 2)
})
