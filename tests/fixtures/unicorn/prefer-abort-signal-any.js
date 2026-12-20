export const combine = (signals) => {
  return AbortSignal.any(signals)
}
