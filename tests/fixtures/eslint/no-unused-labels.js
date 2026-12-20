export const first = (values) => {
  for (const value of values) {
    if (value > 0) {
      return value
    }
  }
}
