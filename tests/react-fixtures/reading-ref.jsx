import { useRef } from 'react'

export const App = () => {
  const valueRef = useRef(0)
  return <span>{valueRef.current}</span>
}
