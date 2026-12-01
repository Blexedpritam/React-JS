
import { useState } from 'react'
import './App.css'
import GetSnapShotBeforeUpdate from './components/GetSnapShotBeforeUpdate'
function App() {
  
  const [data, setData] = useState(0);
  return (
    <>
      <h1>Pratice React JS</h1>
      <GetSnapShotBeforeUpdate data={data}/>
      <button onClick={() => setData(data + 10)}>Update for Props</button>
      
    </>
  )
}

export default App
