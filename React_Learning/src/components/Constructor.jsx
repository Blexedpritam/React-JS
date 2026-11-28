import  { Component } from 'react'

export default class Constructor extends Component {
    constructor(){
        super();
        console.log("This is construtor..");
    }
  render() {
    console.log("It is Render..!!")
    return (
      <div>
            <h2>This is construtor | in react js</h2>
      </div>
    )
  }
}
