export const resolve = (value) => Promise.resolve(value)

export const resolveLater = (value) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), 10)
  })
}
