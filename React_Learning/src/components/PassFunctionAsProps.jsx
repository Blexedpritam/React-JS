import { useState } from "react"


function PassFunctionAsProps() {

  const [result , setResult] = useState(true);
 
  
  return (
    <div>
          {
            result ? <h2 style={{marginLeft:"20px"}}>Hello...</h2> : null 
          }

          <button onClick={() => setResult(!result)}>Toggle Button</button>
    </div>
  )
}

export default PassFunctionAsProps
