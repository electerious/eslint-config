import test from 'node:test'

test('checks the result', async (t) => {
  await t.test('checks a child result', (t) => {
    const values = [1]
    t.assert.strictEqual(values.length, 1)
  })
})
