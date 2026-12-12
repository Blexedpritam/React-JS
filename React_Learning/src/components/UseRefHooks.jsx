import { useRef } from "react";

const UseRefHooks = () => {
    let myRef = useRef();

    function handleinput(){
        // console.log(mySelf.current.value);
        myRef.current.value = "Pritam Kumar";
        myRef.current.style.backgroundColor = "red";
        myRef.current.style.Color = "yellow";
        myRef.current.focus();
        myRef.current.style.display = "none";

    };

    // console.log("Rendering..!!");

    return (
        <>
            <h2>useRef hooks in react js</h2> 
            <input type="text"   ref={myRef}/>
            <button onClick={() => handleinput()}>Update</button>
         
        </>
    );
};

export default UseRefHooks;
