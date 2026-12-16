
const ArrayListingWithMapFun = () => {


    // const employee = ["Pritam Kumar" , "Raju Kumar" , "Binod Kumar"];
    //Using Map Function..!!
    // employee.map((item) => {
    //     console.log("My Name is :" , item);
    // });

    //Using For Loop
    // for(let i = 0 ; i < employee.length; i++){
    //     console.log("My Name is :" , employee[i]);
    // }

    const employyeInfo = [
        {name : "Pritam Kumar" , email : "pritam@example.com" , contact : 123456},
        {name : "Raju Kumar" , email : "raju@example.com" , contact : 897648},
        {name : "Pritam Kumar" , email : "pritam@example.com" , contact : 123456},
        {name : "Prem Kumar" , email : "prem@example.com" , contact : 5449437 },
        {name : "Pritam Kumar" , email : "pritam@example.com" , contact : 123456},
        {name : "Priyanka Kumar" , email : "priyanka@example.com" , contact : 2444845 },
        {name : "Pritam Kumar" , email : "pritam@example.com" , contact : 123456},

    ]


    return (
        <>
            <h2>Array Listing in React Js</h2> 
            {/* {
                employee.map((item) => 
                    <h3>{item}</h3>
                )
            }   */}

            {
                // Using For Loop   // We can't use this
                // for(let i = 0 ; i < employee.length; i++){
                //     <h3>{employee[i]}</h3>
                // }

            }

            <table border={1}>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Email</td>
                        <td>Contact</td>
                    </tr>
                </thead>
                <tbody>
                   {
                    employyeInfo.map((emp, i) =>
                        emp.name === "Pritam Kumar" ?
                        <tr key={i}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.contact}</td>
                        </tr>:null
                    )
                   }
                </tbody>
            </table>


        </>
    );
};

export default ArrayListingWithMapFun;