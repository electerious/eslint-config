export const first = (groups) => {
  for (const group of groups) {
    for (const value of group) {
      if (value > 0) {
        return value
      }
    }
  }
}
