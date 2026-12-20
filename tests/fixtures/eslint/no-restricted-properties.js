import assert from 'node:assert/strict'

export const verify = (actual, expected, other) => {
  assert.equal(actual, expected)
  assert.notEqual(actual, other)
  assert.deepEqual({ actual }, { actual: expected })
  assert.notDeepEqual({ actual }, { actual: other })
}
