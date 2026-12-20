export const read = (open) => {
  using resource = open()
  return resource.read()
}
