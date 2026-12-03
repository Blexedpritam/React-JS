import { useEffect } from "react"

function UseEffectsWithProps(porps) {

    


    useEffect(() => {
        console.log("Use Effect with Props..!!" , porps);
    })

  return (
    <>
        <h2>Use Effects Hooks With Props..!!</h2>  
        <p>Count : {porps.data} </p>
    </>
  )
}

export default UseEffectsWithProps
