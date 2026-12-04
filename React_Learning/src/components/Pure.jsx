import  { PureComponent } from 'react'

class Pure extends PureComponent {

  constructor(){
    super()
    this.state = {
      count : 0
    }
  }

  render() {
    console.log("Re : Rendering..!!");
    return (
      <>
        <h2>Pure Component in React</h2>
        <p>Count : {this.state.count}</p>
        <button onClick={() => {this.setState({count : this.state.count + 1})}}>Count</button>
      </>
    )
  }
}

export default Pure;
