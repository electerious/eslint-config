export const getText = async (url) => {
  const response = await fetch(url)
  return response.text()
}
