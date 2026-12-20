export const query = (url, name) => {
  return url.searchParams.get(name)
}
