export const factorial = (value) => {
  return value <= 1 ? 1 : value * factorial(value - 1)
}
