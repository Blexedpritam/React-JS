import Employee from "./Employee";

const Reuse = () => {
    const list = [
        {name : "Pritam Kumar" , age : 20 , fatherName:"Arun Kumar" },
        {name : "Rishu Kumar" , age : 23 , fatherName:"Unknown Kumar" },
        {name : "Pritam Kumar" , age : 20 , fatherName:"Unkown Kumar" },
        {name : " Kumar" , age : 20 , fatherName:"Unknown Kumar" }
    ]
    return (
        <>
            <h3>Reuse In React Js</h3>
            {
                list.map((item) =>
                    <Employee data={item} />
                )
            }
        </>
    );
};

export default Reuse;