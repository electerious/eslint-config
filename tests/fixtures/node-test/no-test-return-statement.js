import test from 'node:test'

test('asserts and completes normally', (t) => {
  const value = JSON.parse('42')
  t.assert.strictEqual(value, 42)
})
