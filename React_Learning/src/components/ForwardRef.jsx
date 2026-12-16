import { useRef } from "react";
import ChildForwarRef from "./ChildForwarRef";

const ForwardRef = () => {

    let MyRef = useRef();

    function updateInput(){
        MyRef.current.value = "Pritam Kumar";
        MyRef.current.style.backgroundColor = 'aqua';
        MyRef.current.style.color = 'red';
        MyRef.current.focus();
    }

    return (
        <>
           <h2>Forward Ref in React JS</h2>
           <ChildForwarRef ref={MyRef}/> 
           <button onClick={() => updateInput()}>Update</button>
        </>
    );
};

export default ForwardRef;