import test from 'node:test'

test('checks the result', (t) => {
  const message = new Error('Missing file').message
  t.assert.match(message, /missing/iu)
})
