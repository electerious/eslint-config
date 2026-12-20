export const run = (promise, cleanup) => {
  return promise.finally(cleanup)
}
