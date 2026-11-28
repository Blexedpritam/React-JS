import  { Component } from 'react'

class Render extends Component {
  // constructor(){
  //   super();
  //   this.state = {
  //     dep:"CS",
  //   }
  // }
  const 
  render() {
    // console.log("This is Render Method");
    console.log("Render Method" ,this.props.data);

    return (
      <div>
        <h2>This is Render | Life Cycle Method</h2>
        
        <h3>Hello , {this.props.data}</h3>
      </div>
    )
  }
}

export default Render
