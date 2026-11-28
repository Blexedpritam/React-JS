import { useState } from "react";


const FromHandling = () => {

  const [name,setName]=useState("");
  const [option,setOption] = useState("");
  const [agree,setAgree] = useState(false);

  function getFromData(e){
    console.log(name,option,agree);
    e.preventDefault();
  };

  return (
    <div>
        <h2>From Handling</h2>

        <form onSubmit={getFromData}>
            <input type="text" placeholder="Enter Your Name..." style={{marginRight:"20px"}}  onChange={(e) => setName(e.target.value)}/>

            <select style={{marginRight:"20px"}} onChange={(e) => setOption(e.target.value)}>
                <option>Select any options</option>
                <option>A</option>
                <option>B</option>
                <option>C</option>
            </select>

            <input type="checkbox" style={{marginRight:"20px"}} onChange={(e) => setAgree(e.target.checked)}/>
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default FromHandling
