import { useState } from 'react'

export const App = ({ enabled }) => {
  if (enabled) {
    const [count] = useState(0)
    return <span>{count}</span>
  }
  return null
}
