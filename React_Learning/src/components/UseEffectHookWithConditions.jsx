import { useEffect, useState } from "react";

const UseEffectHookWithConditions = () => {
    const [age , setAge] = useState(22);
    const [count , setCount] = useState(0);

    useEffect(() => {
        console.log("Use Effect with Age " , age)
    } , [age])

    useEffect(()=>{
        console.log("Use Effect With Count " , count)
    } , [count])

    return (
        <>
           <h2>
               useEffect Hook With Conditions..!! | spacific states and porps..
           </h2>
           <p>Age : {age}</p>
           <p>Count : {count}</p>
           <button  onClick={() => setAge(23)}>Update Age</button> 
           <button onClick={() => setCount(count + 1)}>Update Count</button>
        </>
    );
};

export default UseEffectHookWithConditions;