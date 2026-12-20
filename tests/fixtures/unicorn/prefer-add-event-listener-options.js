export const listen = (target, callback) => {
  target.addEventListener('click', callback, { once: true })
}
