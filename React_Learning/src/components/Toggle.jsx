import { useState } from "react";

function Toggle(){

    const [result , setResult] = useState(true);
    return(
        <div>
            <h2>Toggle In React</h2>

            {
                result ? <h3>Hello....</h3> : null
            }


            <button style={{marginRight: "30px"}}  onClick={() => setResult(false)}>Hide</button>
            <button style={{marginRight:"30px"}} onClick={() => setResult(true)}>Show</button>
            <button onClick={() => setResult(!result)}>Toggle</button>

        </div>
    )
}

export default Toggle;