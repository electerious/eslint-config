export const sorted = (values) => {
  return values.toSorted((left, right) => left - right)
}
