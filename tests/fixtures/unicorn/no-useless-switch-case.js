export const describe = (value) => {
  switch (value) {
    case 'ready': {
      return 'Ready'
    }
    default: {
      return 'Unknown'
    }
  }
}
