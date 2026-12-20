export const lookup = (map, key) => {
  const value = map.get(key)
  return value ?? 'unknown'
}
