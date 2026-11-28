import { useState } from "react"


const PraticeFromHandling = () => {
    const [name, setName] = useState("");

    function handleSubmit(e){
        console.log(name);
        e.preventDefault();
    }

  return (
    <div>
        <h2>This is from handlig pratice</h2>

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" style={{marginRight:"20px"}} onChange={(e) => setName(e.target.value)} />
        </form>
    </div>
  )
}

export default PraticeFromHandling
