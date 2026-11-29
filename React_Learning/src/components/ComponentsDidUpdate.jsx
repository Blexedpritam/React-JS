import  { Component } from 'react'

class ComponentsDidUpdate extends Component {
    constructor(){
        super();
        this.state = {
            count: 0,
        }
        console.log("Constructor");
    }

    componentDidUpdate(prevProps, prevState){
        console.log("Component Did Update" , prevState.count, this.state.count);

        // if(prevState.count === this.state.count){
        //     alert("Counts are the same...!!");
        // }

        // this.setState({count : this.state.count + 1});

        if(this.state.count < 5 ){
            this.setState({count : this.state.count + 1});
        }

    }
  render() {
    console.log("Render");
    return (
      <>
        <h2>Component Did Update | Life Cycle Method</h2> 
        <p>Hello , {this.state.count} </p>
        <button onClick={() => {this.setState({count : 1})}}>Update</button>
      </>
    )
  }
}

export default ComponentsDidUpdate
