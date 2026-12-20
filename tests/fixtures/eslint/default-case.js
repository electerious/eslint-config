export const describe = (status) => {
  switch (status) {
    case 'ready': {
      return 'Ready'
    }
    case 'waiting': {
      return 'Waiting'
    }
    default: {
      return 'Unknown'
    }
  }
}
