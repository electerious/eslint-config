export const label = (value) => {
  const result = value > 0 ? 'positive' : 'other'
  return result.toUpperCase()
}
