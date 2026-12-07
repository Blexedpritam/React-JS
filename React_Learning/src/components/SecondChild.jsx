
import { useContext } from "react";
import { MyData } from "./ContextApiWithHooks";

const SecondChild = () => {

    const {valueData , getSalary} = useContext(MyData);

    const salary = 50000;
    return (
        <>
            <h2>Second Child</h2>
            <p>Value Data In Super Child Components : {valueData}</p>
            <button onClick={() => getSalary(salary)}>Salary</button>

            
        </>
    );
};

export default SecondChild;