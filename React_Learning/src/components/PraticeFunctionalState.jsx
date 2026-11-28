import { useState } from "react"

const PraticeFunctionalState = () => {
  const [count, setCount] = useState(0);

  const handleCount =() => {
    setCount(count +1);
  }

  return (
    <div>
        <h2>This is Functional useState pratice</h2>
        {/* <p>{count}</p> */}
        <button onClick={handleCount}>Click  Me {count}</button>
    </div>
  )
}

export default PraticeFunctionalState
