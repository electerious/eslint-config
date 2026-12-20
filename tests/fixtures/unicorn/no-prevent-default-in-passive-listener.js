export const listen = (element, log) => {
  element.addEventListener('touchstart', (event) => log(event.type), { passive: true })
}
