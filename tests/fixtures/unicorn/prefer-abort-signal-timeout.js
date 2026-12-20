export const load = (url) => {
  return fetch(url, { signal: AbortSignal.timeout(1000) })
}
