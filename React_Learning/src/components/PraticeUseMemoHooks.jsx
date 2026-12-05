import { useMemo, useState } from "react";

const PraticeUseMemoHooks = () => {
    const [number , setNumber] = useState(0);
    const multiplier = 4;
    const [userName , setUserName] = useState("Pritam Kumar");

    const calculateNumberAndMultipiler = useMemo(()=>{
        console.log("Use Memo Component Rendered..!!");

        return number * multiplier;
    } , [number , multiplier]);

    console.log("Component Renderd !!");
    return (
        <>
           <h2>PraticeUseMemoHooks in React</h2>
           <p>Number : {number}</p>
           <p>Multipiler :{calculateNumberAndMultipiler}</p>
           <button onClick={() => setNumber(2)}>Update Number</button>

           <p>User Name : {userName}</p>
           <button onClick={() => setUserName("Rahul Kumar")}>Update UserNam</button> 
        </>
    );
};

export default PraticeUseMemoHooks;