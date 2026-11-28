import { Component } from "react";

class PraticeClassState extends Component {

    constructor(){
        super();
        this.state ={
                name : "Rahul kumar",
        };
    };

    updateName(){
        alert(`Welcome to devloper Zone`);
        this.setState({
            name: "Devloper"
        })
    }

    render(){
        return(
            <>
                <p>This is partice for class state components</p>
                <p>{this.state.name}</p>
                <button onClick={() => this.updateName()}>Click Me</button>
            </>
        )
    }
}

export default PraticeClassState;