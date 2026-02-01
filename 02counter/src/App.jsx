import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  let [counter, setCounter] = useState(1)




  // let counter = 5;

  
  const addValue = () => {
    if(counter < 20) {
      
      setCounter(counter + 1)
    }
    
  }


  const removeValue = () => {
    
      if(counter > 0) {
        
        setCounter(counter - 1)
      }
      
  }


  return (
    <>
      <h1>
        1-"Counter"+1
      </h1>


     {/* //UI updation is done by React not user */}

      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>Add value</button>
      <br/>
      <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
