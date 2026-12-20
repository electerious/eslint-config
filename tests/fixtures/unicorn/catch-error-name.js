export const parse = (text) => {
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new Error('Invalid JSON', { cause: error })
  }
}
