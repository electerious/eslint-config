import test from 'node:test'

test('asserts each property', (t) => {
  const record = JSON.parse('{"name":"Ada","age":36}')
  t.assert.strictEqual(record.name, 'Ada')
  t.assert.strictEqual(record.age, 36)
})
