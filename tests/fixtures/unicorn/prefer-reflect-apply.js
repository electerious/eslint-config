export const invoke = (callback, receiver, arguments_) => {
  return Reflect.apply(callback, receiver, arguments_)
}
