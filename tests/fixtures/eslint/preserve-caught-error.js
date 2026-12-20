export const parseValue = (serialized) => {
  try {
    return JSON.parse(serialized)
  } catch (error) {
    throw new Error('Invalid JSON', { cause: error })
  }
}
