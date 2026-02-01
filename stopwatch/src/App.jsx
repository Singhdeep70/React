import { useState } from 'react'
// import Watch from './Watch'
import Watch from './watch'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Watch />
    </>
  )
}

export default App
