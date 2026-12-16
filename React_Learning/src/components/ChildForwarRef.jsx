
import { forwardRef } from "react";

const ChildForwarRef = (props, ref) => {
    return (
        <>
           <h2>This is Child of ForwardRef Components....</h2>
           <input type="text"  ref={ref}/> 
        </>
    );
};

export default forwardRef(ChildForwarRef);