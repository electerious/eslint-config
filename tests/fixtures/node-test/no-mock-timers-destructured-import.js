import test from 'node:test'

test('checks the result', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const callback = t.mock.fn()
  setTimeout(callback, 20)
  t.mock.timers.tick(20)
  t.assert.strictEqual(callback.mock.callCount(), 1)
})
