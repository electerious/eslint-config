export const handle = async (event, save) => {
  event.preventDefault()
  const target = event.currentTarget
  await save(target)
}
