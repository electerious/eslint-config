export const unsubscribe = (target, listener) => {
  target.removeEventListener('click', listener)
}
