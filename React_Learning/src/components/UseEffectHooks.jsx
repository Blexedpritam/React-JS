import { useEffect, useState } from "react"

function UseEffectHooks() {
    const [count , setCount ] = useState(0);


    // it use Life Cycle Method in Function based Components...!! 
    useEffect(() => {
        console.log("Use Effect In React");
    })
  return (
    <>
        <h2>Hooks In React </h2>  
        <p> {count} </p>
        <p onClick={() => setCount(count + 1)}>Update Count</p>
    </>
  )
}

export default UseEffectHooks
