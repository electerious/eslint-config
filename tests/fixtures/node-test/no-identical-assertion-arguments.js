import test from 'node:test'

test('compares actual and expected values', (t) => {
  const number = JSON.parse('42')
  t.assert.strictEqual(number, 42)
})
