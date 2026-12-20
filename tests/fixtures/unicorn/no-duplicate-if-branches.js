export const describe = (value) => {
  if (value > 0) {
    console.log('Positive value')
    return 'positive'
  }
  return 'other'
}
