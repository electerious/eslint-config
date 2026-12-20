export const createMath = () => ({
  ...Math,
  double(value) {
    return value * 2
  },
})
