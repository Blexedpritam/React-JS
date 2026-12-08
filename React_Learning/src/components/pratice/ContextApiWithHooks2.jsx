import  {createContext, useState} from 'react';
import FirstChildTwo from './FirstChildTwo';

export const SetData = createContext();

const ContextApiWithHooks2 = () => {
    const[data , setData] = useState(1);
    const[salary , setSalary] = useState(1);

    const getSalary = (val) => {
        console.log("This is Get Salary fun.." , val)
        setSalary(val);
    }
    return (
        <SetData.Provider value={{valueData : data , getSalary}}>
            <>
               <h2>Context API With Hooks In React</h2>
               <p>Get Salary From Super Child : {salary} </p>
               <button onClick={() => setData(data + 1)}>Update Data</button>
               <FirstChildTwo />
                
            </>
        </SetData.Provider>
    );
};

export default ContextApiWithHooks2;