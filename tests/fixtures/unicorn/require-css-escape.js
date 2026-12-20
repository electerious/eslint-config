export const select = (document, CSS, identifier) => {
  return document.querySelector(`#${CSS.escape(identifier)}`)
}
