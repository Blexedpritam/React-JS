import { useState } from "react";


function FromValdation() {
  
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState(false);
    const [passwordErr, setPassErr] = useState(false);

  
    function submitFrom(e){
       if(email.length < 5 || password.length < 7){
        alert("Enter Your From Properly");
       }
       else{
        alert("Your From Fill Upp..!!");
       }

        e.preventDefault();
    }


    function emailHandler(e){
        let element = e.target.value;
        if(element.length < 5){
            // console.log("Minimum 5 letters required..!!");
            setErr(true);
        }
        else{
            setErr(false);
        }
        setEmail(element);
    }

    function passwordHandler(e){
        let element = e.target.value;
        if(element.length < 7){
            // console.log("Minumum 7 letters required..!!");
            setPassErr(true);
        }
        else{
            setPassErr(false);
        }
        setPassword(element);
    }

  return (
    <>
      <h2>Pratice From Validation</h2>

        <form onSubmit={submitFrom}>
            <input type="email" placeholder="Enter Your Email..." onChange={emailHandler} />{err ? <span>Minimum 5 letters required..!!</span> : <span></span>}
            <br/>
            <br/>
            <input type="password" placeholder="Enter Your Password.."  onChange={passwordHandler}/>{passwordErr ? <span>Minimum 7 letters required..!!</span> : <span></span>}
            <br/>
            <br />
            <br />
            <button>Submit</button>
        </form>
    </>
  )
}

export default FromValdation
