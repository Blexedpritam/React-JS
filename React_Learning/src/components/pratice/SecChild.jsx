import { useContext } from "react";
import { SetData } from "./ContextApiWithHooks2";


const SecChild = () => {

    const {valueData , getSalary} = useContext(SetData);

    const salary = 50000;
    return (
        <>
            <h2>This Is Second Child Components : {valueData}</h2>   
            <button onClick={() => getSalary(salary)}>Salary</button>
        </>
    );
};

export default SecChild;