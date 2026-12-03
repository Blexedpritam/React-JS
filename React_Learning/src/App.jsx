
import { useState } from 'react'
import './App.css'
import UseEffectsWithProps from './components/UseEffectsWithProps'


function App() {
  const [count , setCount] = useState(0);
  return (
    <>
      <h1>Pratice React JS</h1>
      <UseEffectsWithProps data={count}/>
      <button onClick={() => setCount(count + 1)}>Button </button>
    </>
  )
}

export default App
