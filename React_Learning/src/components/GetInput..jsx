import { useState } from "react";

function GetInput(){
 
    const[data, setData] = useState(null);
    const [print, setPrint] = useState(false);

    function getValue(val){
        setData(val.target.value);
        setPrint(false);
    }

   



    return(

        <div>
        {
            print ? <h2>{data}</h2> : null
        }

        
       
       

        <input type="text" onChange={getValue} />
        <button onClick={() => setPrint(true)}>Show Data</button>
        </div>
    )
};

export default GetInput;
