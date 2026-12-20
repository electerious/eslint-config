export const print = (values) => {
  for (const value of values) {
    if (value <= 0) {
      continue
    }
    console.log(value)
  }
}
