
const NestedListWithNestedArray = () => {

    const employee = [
        {name : "Rahul Kumar" , age : 20 , contact: 1234567890 , address : [
            {city : "Patna" , houseNo: 123 },
            {city : "Gaya" , houseNo: 234 },
            {city : "Patna" , houseNo: 678 }
        ]},
        {name : "Vishal Kumar" , age : 21 , contact: 1234567891 , address : [
            {city : "Patna" , houseNo: 123 },
            {city : "Gaya" , houseNo: 234 },
            {city : "Patna" , houseNo: 678 }
        ]},
        {name : "Sumit Kumar" , age : 18 , contact: 1234567892 , address : [
            {city : "Patna" , houseNo: 123 },
            {city : "Gaya" , houseNo: 234 },
            {city : "Patna" , houseNo: 678 }
        ]}
    ]

    return (
        <div>
            <h2>This is  Nested List with Nested Array</h2>

            <table border={1}>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Name</td>
                        <td>Age</td>
                        <td>Contact</td>
                        <td>Address</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        employee.map((emp,i) => 
                            <tr key={i}> 
                                <td>{i + 1}</td>
                                <td>{emp.name}</td>
                                <td>{emp.age}</td>
                                <td>{emp.contact}</td>
                                <td>
                                    <table>
                                        <tbody>
                                            {
                                                emp.address.map((location,j) =>
                                                    <tr key={j}>
                                                        <td>{location.city}</td>
                                                        <td>{location.houseNo}</td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
};

export default NestedListWithNestedArray;