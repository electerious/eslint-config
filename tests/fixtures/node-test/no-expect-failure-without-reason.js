import test from 'node:test'

test('documents an expected failure', { expectFailure: 'Known issue' }, (t) => {
  const values = [1]
  t.assert.strictEqual(values.length, 1)
})
