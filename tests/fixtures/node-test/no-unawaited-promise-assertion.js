import test from 'node:test'

test('checks the result', async (t) => {
  await t.assert.rejects(async () => {
    await Promise.reject(new Error('Failed'))
  }, /Failed/u)
})
