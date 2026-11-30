import  { Component } from 'react'

class ShouldComponentUpdateMethod extends Component {

    constructor(){
        super();
        this.state = {
            count : 0,
        }
    }

    shouldComponentUpdate(){
        console.log("shouldComponentUpdate fun call" , this.state.count);
        

        if (this.state.count > 5 && this.state.count < 10) {
            return true;
        }
    }

    render() {
        return (
          <>
            <h2>ShouldComponentUpdateMethod | Life Cycle Method</h2> 
            <p>Couny : {this.state.count}</p>
            <button onClick={() => {this.setState({count : this.state.count + 1})}}>Click</button>
          </>
        )
    }
}

export default ShouldComponentUpdateMethod;
