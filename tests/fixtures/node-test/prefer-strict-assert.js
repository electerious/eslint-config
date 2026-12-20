import assert from 'node:assert/strict'
import test from 'node:test'

test('checks the result', () => {
  const values = [1]
  assert.equal(values.length, 1)
})
