export const greet = (name, { greeting = 'Hello', punctuation = '!' } = {}) => `${greeting} ${name}${punctuation}`
