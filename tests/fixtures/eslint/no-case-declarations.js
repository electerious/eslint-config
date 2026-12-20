export const describe = (status) => {
  switch (status) {
    case 'ready': {
      const label = 'Ready'
      return label
    }
    default: {
      return 'Unknown'
    }
  }
}
