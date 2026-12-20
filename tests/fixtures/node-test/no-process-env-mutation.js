import test from 'node:test'

test('reads a separate environment', (t) => {
  const environment = { ...process.env, MODE: 'test' }
  t.assert.strictEqual(environment.MODE, 'test')
})
