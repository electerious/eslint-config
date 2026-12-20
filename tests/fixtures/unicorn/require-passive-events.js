export const listen = (target, listener) => {
  target.addEventListener('touchstart', listener, { passive: true })
}
