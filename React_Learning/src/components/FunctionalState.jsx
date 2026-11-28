import { useState } from "react"
const FunctionalState = () => {
  const [count, setCount] = useState("Pritam");

  function updateCount(){
    setCount("You Clicked On Button");
  }

  return (
    <div>
        <h1>BlexedPritam is here !!</h1>
        <h2>{count}</h2>
        <button onClick={updateCount}>Click for the updation</button>
    </div>
  )
}

export default FunctionalState;
