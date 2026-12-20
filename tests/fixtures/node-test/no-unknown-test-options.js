import test from 'node:test'

test('checks a tagged result', { tags: ['unit'] }, (t) => {
  const values = [1]
  t.assert.strictEqual(values.length, 1)
})
