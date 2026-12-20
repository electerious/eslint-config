export const combine = (values, enabled) => [...values, ...(enabled ? [1] : [])]
