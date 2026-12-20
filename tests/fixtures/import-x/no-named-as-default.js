import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const read = (filename) => readFile(path.resolve(filename), 'utf8')
