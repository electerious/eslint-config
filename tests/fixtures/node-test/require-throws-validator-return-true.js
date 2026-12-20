import test from 'node:test'

test('checks the result', (t) => {
  t.assert.throws(
    () => JSON.parse('{'),
    (error) => {
      t.assert.ok(error instanceof SyntaxError)
      return true
    },
  )
})
