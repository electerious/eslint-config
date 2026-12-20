export const drain = (items) => {
  while (items.length > 0) {
    console.log(items.pop())
  }
}
