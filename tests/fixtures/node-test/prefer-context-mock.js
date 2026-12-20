import test from 'node:test'

test('checks the result', (t) => {
  const callback = t.mock.fn()
  callback()
  t.assert.strictEqual(callback.mock.callCount(), 1)
})
