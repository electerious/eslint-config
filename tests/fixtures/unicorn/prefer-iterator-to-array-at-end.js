export const doubled = (values) => {
  return values
    .values()
    .map((value) => value * 2)
    .toArray()
}
