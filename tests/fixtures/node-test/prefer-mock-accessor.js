import test from 'node:test'

test('checks the result', (t) => {
  const service = {
    get value() {
      return 1
    },
  }
  t.mock.getter(service, 'value', () => 2)
  t.assert.strictEqual(service.value, 2)
})
