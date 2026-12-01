import  { Component } from 'react'

class GetSnapShotBeforeUpdate extends Component {
    constructor(){
        super();
        this.state = {
            count : 0,
        }
    }
    

    getSnapshotBeforeUpdate(prevProps , prevState){
        // console.log("Get Snap Shot Before Update");
        console.log("Get Snapspot Before Update ");
        if(prevProps){
            console.log("This is inside on prevPros");
            return prevProps.data
        }
        else if(prevState.count){
            console.log("This is inside on prevState")
            return prevState.count
        }
        // return prevProps.data + prevState.count;

    }
    componentDidUpdate(prevProps, prevState, snapshot){
        console.log("After Update" );
        console.log("SnapShot :" , snapshot)
    }
  render() {
    
    return (
      <>
        <h2>Get Snap Shot Before Update | Life Cycle Method</h2>
        <p>Hello... {this.props.data} </p>
        <p>Count : {this.state.count}</p>
        <button onClick={() => {this.setState({count : this.state.count + 1})}}>
        Update for State
      </button>
      </>
    )
  }
}

export default GetSnapShotBeforeUpdate;
