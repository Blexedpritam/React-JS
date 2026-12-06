import { useCallback, useState } from "react";
import ExampleUseCallBackHook from "./ExampleUseCallBackHook";

const UseCallBackHook = () => {
    const[count , setCount] = useState(0);
    const [item , setItem] = useState(2);

    const newData = useCallback( () => {
        console.log("New data function" , item);
    }, [item])

    return (
        <>
         <h2>Use Call Back Hooks In React JS</h2>
         <p>Count : {count}</p>
         <button onClick={() => setCount(count + 1)}>Update Count</button>
         <ExampleUseCallBackHook item = {item} data = {newData} />
         <button onClick={() => setItem(item * 2)}>Update Item</button>
        </>
    );
};

export default UseCallBackHook;