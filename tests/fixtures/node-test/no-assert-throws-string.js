import test from 'node:test'

test('checks the result', (t) => {
  t.assert.throws(() => JSON.parse('{'), SyntaxError)
})
