import SecondChild from "./SecondChild";
import { useContext } from "react";

import { MyData } from "./ContextApiWithHooks";

const FirstChild = () => {
    const {valueData} = useContext(MyData);
    return (
        <>
            <h2>First Child</h2>
            <p>Value Data in Child Components: {valueData}</p>
            <SecondChild/>
        </>
    );
};

export default FirstChild;