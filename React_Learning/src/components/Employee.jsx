
const Employee = (props,) => {
    return (
        <>
          <p>{props.data.name}</p>  
          <p>{props.data.age}</p>  
          <p>{props.data.fatherName}</p>  

        </>
    );
};

export default Employee;