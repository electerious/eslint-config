import test from 'node:test'

for (const value of [1, 2]) {
  test(`checks value ${value}`, (t) => {
    t.assert.strictEqual(value * 2, value + value)
  })
}
