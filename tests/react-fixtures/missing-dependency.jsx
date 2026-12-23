import { useEffect } from 'react'

export const App = ({ name }) => {
  useEffect(() => {
    document.title = name
  }, [])
  return <span>{name}</span>
}
