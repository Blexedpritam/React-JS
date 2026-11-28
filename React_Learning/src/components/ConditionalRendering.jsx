import { useState } from "react";

function ConditionalRendering(){
    const [vote] = useState(18);

    if(vote > 18){
        return(
            <div>
                <h2>You can vote</h2>
            </div>
        )
    }else{
        return(
            <div>
                <h2>You cannot vote</h2>
            </div>
        )
    }



}

export default ConditionalRendering;