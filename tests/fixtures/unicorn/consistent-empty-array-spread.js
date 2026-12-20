export const combine = (values, enabled) => {
  return [...values, ...(enabled ? [1] : [])]
}
