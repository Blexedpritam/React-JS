import { useState, createContext } from "react";
import FirstChild from "./FirstChild";
import ChildA from "./ChildA";


//Create , Provide , Use
export const MyData = createContext();

const ContextApiWithHooks = () => {
    const [data, setData] = useState(1);
    const [salary,setSalary] = useState(1);

    const getSalary = (val) => {
        console.log("Get Salary Fun" , val);
        setSalary(val);
    }
    return (
        <MyData.Provider value={{valueData : data , getSalary }}>
            <>
                <h2>Context API With Hooks In React JS</h2>
                <p>Get Salary Data From Super Child {salary}</p>
                <button onClick={() => setData(data + 1)}>Update Data</button>
                <FirstChild/>
                <ChildA/>
            </>
        </MyData.Provider>
    );
};

export default ContextApiWithHooks;