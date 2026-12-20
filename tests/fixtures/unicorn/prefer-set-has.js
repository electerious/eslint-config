const allowed = new Set(['read', 'write'])
export const isAllowed = (value) => {
  return allowed.has(value)
}
