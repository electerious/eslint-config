export const schedule = (callback) => {
  queueMicrotask(callback)
}
