export const observe = (Observer, element, callback) => {
  const observer = new Observer(callback)
  observer.observe(element)
  return observer
}
