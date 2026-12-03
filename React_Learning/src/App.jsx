
// import { useState } from 'react'
import './App.css'
import UseEffectHooks from './components/UseEffectHooks'
// import ComponentWillUnmount from './components/ComponentWillUnmount'
// import PracticeGetSnapShotBeforeUpdate from './components/PracticeGetSnapShotBeforeUpdate';

function App() {
  
  // const [data, setData] = useState(0);
  return (
    <>
      <h1>Pratice React JS</h1>
      {/* <PracticeGetSnapShotBeforeUpdate data={data}/> */}
      {/* <button onClick={() => setData(data + 10)}>Update for Props</button> */}
      {/* <ComponentWillUnmount/> */}
      <UseEffectHooks/>
    </>
  )
}

export default App
