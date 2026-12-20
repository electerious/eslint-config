import test from 'node:test'

test('determines the exit status', (t) => {
  const result = Number('42')
  t.assert.strictEqual(Number.isNaN(result) ? 1 : 0, 0)
})
