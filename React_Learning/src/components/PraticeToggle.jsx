import { useState } from "react"


const PraticeToggle = () => {

  const [result, setResult] = useState(true);

  return (
    <div>
        {
            result ? <h2>Hello This is Hide Data</h2> : null
        }

        <button onClick={() => setResult(true)}>Show</button>
        <button onClick={() => setResult(!result)}>Toggle</button>
    </div>
  )
}

export default PraticeToggle
