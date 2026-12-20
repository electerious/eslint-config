export const describe = (value) => {
  if (value > 10) {
    return 'large'
  }
  if (value > 0) {
    return 'positive'
  }
  return 'other'
}
