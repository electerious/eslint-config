import { readFile } from 'node:fs/promises'

export const readJson = async (path) => {
  return JSON.parse(await readFile(path, 'utf8'))
}
