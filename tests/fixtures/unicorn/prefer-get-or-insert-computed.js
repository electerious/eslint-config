export const lookup = (map, key, create) => {
  return map.getOrInsertComputed(key, create)
}
