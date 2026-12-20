export const group = (values) => {
  return Object.groupBy(values, (value) => value.category)
}
