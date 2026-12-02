import  { Component } from 'react'

class ForToggle extends Component {

    componentWillUnmount(){
        alert("Component , Now removed..!!");
        // console.log("Component , Now removed..!!");
    }


  render() {
    return (
      <>
        <p>This is Toggle Components..!!</p>
      </>
    )
  }
}

export default ForToggle;
