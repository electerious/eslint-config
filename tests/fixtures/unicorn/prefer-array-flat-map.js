export const tokens = (values) => {
  return values.flatMap((value) => value.split(' '))
}
