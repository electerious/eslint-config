import test from 'node:test'

test('checks the result', (t) => {
  const service = {
    read() {
      return 1
    },
  }
  t.mock.method(service, 'read', () => 2)
  t.assert.strictEqual(service.read(), 2)
})
