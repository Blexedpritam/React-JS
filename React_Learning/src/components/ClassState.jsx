import { Component } from "react";

class ClassState extends Component{

    constructor(){
        super();
        this.state ={
            count: 0,
        };
    };

    updateName(){
        // alert(`You cliked on class state components by Roushan`);
        this.setState({
            count : this.state.count + 1,
        });
    };

    render(){
        return(
            <>
                <h1>{this.state.count}</h1>
                <button onClick={() => this.updateName()}>Class State Hooks</button>
            </>
        )
    }
}

export default ClassState;