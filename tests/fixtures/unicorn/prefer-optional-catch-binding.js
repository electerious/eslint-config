export const parse = (text) => {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}
