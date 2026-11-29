import  { Component } from 'react'

export class PraticeComponentDidUpdate extends Component {
  constructor(){
    super();
    this.state ={
      count : 1,
    }
    console.log("Constructor");
  }
  // this react life cycle method is use on updating : component did update ... it has three arguments - prevProps , prevState , sanpshot
  componentDidUpdate(prevpProps , prevState ){
    console.log("ComponnetDidUpdate fun call" , prevState , this.state.count);

    if(prevState.count === this.state.count ){
      alert("Counts Are Same");
    }

    //we can use setSate direct in componentDidUpate ... we have to use in condition ..!!!
    if(this.state.count <= 5){
      this.setState({count : this.state.count + 1});
    }
  }
  render() {
    console.log("Render");
    return (
      <>
        <p>{this.state.count}</p>
        <button onClick={() => {this.setState({count : 1})}} >Button</button>
      </>
    )
  }
}

export default PraticeComponentDidUpdate
