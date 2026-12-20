export const label = (value) => {
  if (value > 10) {
    return 'large'
  }
  if (value > 0) {
    return 'positive'
  }
  return 'small'
}
