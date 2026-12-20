import { beforeEach, describe, it } from 'node:test'

describe('counter', () => {
  let values
  beforeEach(() => {
    values = [1]
  })
  it('starts with one value', (t) => {
    t.assert.strictEqual(values.length, 1)
  })
})
