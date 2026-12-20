export const remove = (text) => {
  return text.replaceAll(/[!?]/gu, '')
}
