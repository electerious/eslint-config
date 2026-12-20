export const run = (promise, handle, fail) => {
  return promise.then(handle).catch(fail)
}
