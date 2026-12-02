import  { Component } from 'react'

class PracticeGetSnapShotBeforeUpdate extends Component {
    constructor(){
        super();
        this.state = {
            count : 0,
        }
    }
    componentDidUpdate(prevProps,prevState,snapshot){
        console.log("componentDidUpdate");

        return prevProps.data + prevState.count;

    }
    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log("After Update");
        console.log("SnapShot : " , snapshot);
    }
  render() {
    return (
      <>
        <h2>Practice Get Snap Shot Before Update | Life Cycle Method</h2> 
        <p> Data : {this.props.data} </p>

      </>
    )
  }
}

export default PracticeGetSnapShotBeforeUpdate
