
import './App.css'
import Render from './components/Render'
import {useState} from 'react';

function App() {
  
const[name , setName] = useState("Pritam Kuamr");
  return (
    <>
      <h1>Pratice React JS</h1>
      <Render data={name}/>
      <button onClick={() => setName("Anshika Kumari")}>Update me</button>
    </>
  )
}

export default App
