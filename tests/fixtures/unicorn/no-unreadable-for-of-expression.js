export const print = (record) => {
  const entries = Object.entries(record)
  for (const [key, value] of entries) {
    console.log(key, value)
  }
}
