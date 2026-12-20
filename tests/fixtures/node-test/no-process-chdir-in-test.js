import path from 'node:path'
import test from 'node:test'

test('resolves a path using an explicit directory', (t) => {
  const filename = path.resolve(import.meta.dirname, 'example.js')
  t.assert.strictEqual(path.basename(filename), 'example.js')
})
