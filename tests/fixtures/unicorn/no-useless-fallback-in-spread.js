export const createRecord = (enabled) => {
  return { ...(enabled && { enabled }) }
}
