import  { Component, createRef } from 'react'

class Ref extends Component {

    constructor(){
        super();
        this.myRef = createRef();
    }

    // componentDidMount(){
    //     console.log(this.myRef.current.value = "Pritam Kumar");
    // }

    handle(){
        console.log(this.myRef);
        console.log(this.myRef.current.value);
    }

  render() {
    return (
      <>
        <h2>Class based useRef hook in React</h2>
        <input type="text" ref={this.myRef} />
        <button onClick={() => this.handle()}>Clicked</button>
      </>
    )
  }
}

export default Ref
