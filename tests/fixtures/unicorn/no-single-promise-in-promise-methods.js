export const both = (first, second) => {
  return Promise.all([first(), second()])
}
