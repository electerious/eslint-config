export const run = (callback, cleanup) => {
  try {
    return callback()
  } finally {
    cleanup()
  }
}
