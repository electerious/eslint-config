import test from 'node:test'

test('always checks the result', (t) => {
  const value = JSON.parse('true')
  t.assert.strictEqual(value, true)
})
