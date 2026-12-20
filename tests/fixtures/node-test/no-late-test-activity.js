import test from 'node:test'

test('waits for the scheduled callback', async (t) => {
  const value = await new Promise((resolve) => setTimeout(() => resolve(42), 0))
  t.assert.strictEqual(value, 42)
})
