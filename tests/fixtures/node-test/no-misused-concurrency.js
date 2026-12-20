import test from 'node:test'

test('runs independent child tests', { concurrency: true }, async (t) => {
  await Promise.all([
    t.test('checks the first result', (t) => {
      const values = [1]
      t.assert.strictEqual(values.length, 1)
    }),
    t.test('checks the second result', (t) => {
      const values = [1, 2]
      t.assert.strictEqual(values.length, 2)
    }),
  ])
})
