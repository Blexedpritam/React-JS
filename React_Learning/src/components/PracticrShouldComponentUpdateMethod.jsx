import  { Component } from 'react'

class PracticrShouldComponentUpdateMethod extends Component {
    constructor(){
        super();
        this.state = {
            count : 0,
        }
        console.log("Conturtor Call..");
    }

    // This method is called in last..
    componentDidUpdate(){
        console.log("ComponentDidUpdate Method Call.. ");

        // if(prevState.count > 5){
        //     this.state.count;
        // }
    }

    //This method called first and then after the other method will call and method default return value is false.. 
    shouldComponentUpdate(){
        console.log("This is Should Components Update Method" , this.state.count);
        if(this.state.count > 5 && this.state.count < 10){
            return true;
        }
    }
  render() {
    console.log("Render Call ...!!");
    return (
      <>
        <h2>
            PracticeShouldComponentUpdateMethod Life Cycle Method | Pratice 
        </h2>
        <p>Count : {this.state.count} </p>
        <button onClick={()=> this.setState({count : this.state.count + 1})}>
            Click Me 
        </button>
        

      </>
    )
  }
}

export default PracticrShouldComponentUpdateMethod


// This is hierarchy of life cycle method during functions updations..!!

// This is Should Components Update Method 8
// This is Should Components Update Method 8
// PracticrShouldComponentUpdateMethod
// Render Call ...!!
// Render Call ...!!
// ComponentDidUpdate Method Call.. 
