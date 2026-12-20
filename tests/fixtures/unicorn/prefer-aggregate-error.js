export const fail = (errors) => {
  throw new AggregateError(errors, 'Operations failed')
}
