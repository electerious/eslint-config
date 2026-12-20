import test from 'node:test'

test('checks the result', (t) => {
  let values = [1]
  t.after(() => {
    values = []
  })
  t.assert.strictEqual(values.length, 1)
})
