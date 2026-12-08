import { useContext } from "react";
import { SetData } from "./ContextApiWithHooks2";
import SecChild from "./SecChild";



const FirstChildTwo = () => {
    const {valueData} = useContext(SetData);
    return (
        <>
            <h2>This is 1st Child Components..!! : {valueData}</h2>
            <SecChild/>
        </>
    );
};

export default FirstChildTwo;