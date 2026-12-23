import { useState } from 'react'

const Child = ({ count }) => <span>{count}</span>

export const App = () => {
  const [count, setCount] = useState(0)
  return (
    <button
      type="button"
      onClick={() => {
        document.title = 'Updated'
        setCount(count + 1)
      }}
    >
      <Child count={count} />
    </button>
  )
}
