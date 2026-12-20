export const lacksName = (record) => {
  return !('name' in record)
}
