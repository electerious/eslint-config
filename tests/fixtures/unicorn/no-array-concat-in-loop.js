export const combine = (groups) => {
  const values = []
  for (const group of groups) {
    values.push(...group)
  }
  return values
}
