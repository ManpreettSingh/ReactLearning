import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter,setCounter] = useState(0);

  const addValue = () => {
    counter=counter+1
    setCounter(counter)
  }

  const removeValue = () => {
    if(counter<=0) {
      counter
    }
    else{
      counter=counter-1
      setCounter(counter)
    }
  }
  return (
    <>
      <h1>Chai and code</h1>
      <h2>{counter}</h2>
      <button onClick={addValue}>Increase counter</button>
      <br></br>
      <br></br>
      <button onClick={removeValue}>Decrease counter</button>
    </>
  )
}

export default App
