export const count = (limit) => {
  let total = 0
  for (let index = 0; index < limit; index++) {
    total += index
  }
  return total
}
