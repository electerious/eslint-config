import test from 'node:test'

test('uses the promise completion mechanism', async (t) => {
  const value = await Promise.resolve(42)
  t.assert.strictEqual(value, 42)
})
