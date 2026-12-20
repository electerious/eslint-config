export const wrap = (target) => {
  return new Proxy(target, {
    set(record, key, value) {
      return Reflect.set(record, key, value)
    },
  })
}
