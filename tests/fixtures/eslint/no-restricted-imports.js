import assert from 'node:assert/strict'

export const verify = (actual, expected) => {
  assert.equal(actual, expected)
}
