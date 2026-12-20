import test from 'node:test'

test('awaits an asynchronous operation', async (t) => {
  const value = await Promise.resolve(42)
  t.assert.strictEqual(value, 42)
})
