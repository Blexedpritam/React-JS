import  { Component } from 'react'

class PraticeLifeCycleConcept extends Component {
    //constructor call it first ...in Web
    //It call it only one before the HTML renders.. 
    constructor(){
        super();
        console.log("This is Constructor ..!")
        this.state = {
            name : "Pritam Kumar",
        }
    }
    //It Calls after the render method and it call it only one time . this is used API .
    componentDidMount(){
        console.log("This is Compunt did mount..!!")
    }

  render() {
    // It calls whenever the components render or update !
    console.log("This is render method ..")
    return (
      <>
        <h2>Practing Life Cycle Method in React JS</h2>
        {/* 
            *show the consturctor name 
            *whenever we click the button it's update and call the setName method ..!!
        */}
        <p>Hello , {this.state.name}</p> 
        <button onClick={() => {this.setState({name : "Rhoit Kumar"})}}>Click me</button> 
      </>
    )
  }
}

export default PraticeLifeCycleConcept
