export const lookup = (record, key) => {
  if (Object.hasOwn(record, key)) {
    return record[key]
  }
}
