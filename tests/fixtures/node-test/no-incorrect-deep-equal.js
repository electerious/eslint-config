import test from 'node:test'

test('checks the result', (t) => {
  const result = Array.from({ length: 2 }, (_, index) => index)
  t.assert.deepStrictEqual(result, [0, 1])
})
