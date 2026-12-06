import { memo } from "react";

const ExampleUseCallBackHook = (props) => {
    console.log("This is child component...!!" , props);
    return (
        <div>
            <span>Item : {props.item}</span>
        </div>
    );
};

export default memo(ExampleUseCallBackHook);