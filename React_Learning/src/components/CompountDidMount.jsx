import  { Component } from 'react'

 class CompountDidMount extends Component {
    constructor(){
        super();
        console.log("This is Consturtor..!!");
        this.state = {
            name: "Pritam Kumar"
        }
    }

    componentDidMount(){
        console.log("This is Component Did Mount Rerendring..!!");
    }

  render() {
    console.log("This is Render !!")
    return (
      <>
        <h2>This is CompoundDidMount | Life Cycle Method</h2>  
        <p>Hello , {this.state.name} </p>
        <button onClick={() => {this.setState({name:"Anshika Kuamari"})}}>Click Me </button>  
      </>
    )
  }
}

export default CompountDidMount
