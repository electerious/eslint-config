export const file = (parts) => {
  return new File(parts, 'example.txt', { type: 'text/plain' })
}
