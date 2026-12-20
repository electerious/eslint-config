import test from 'node:test'

test('checks two independent results', (t) => {
  const name = 'Ada'
  const values = [1, 2]
  t.assert.strictEqual(name.length, 3)
  t.assert.strictEqual(values.length, 2)
})
