
import React,{useState} from 'react'


function Counter() {
    const [count,setCount]=useState(0)

  function handleIncrement(){
    setCount((p)=>count+1)
  }
  function handleDcrement(){
    if(count>0){
      setCount((p)=>count-1)
    }else{
      setCount(0)
    }

  }
  return (
    <div >
      <h1>Counter :  {count}</h1>
     
      <button onClick={()=>handleIncrement()}>Increment</button>

      <button onClick={()=>handleDcrement()}>Decremment</button>
    </div>
  )
}

export default Counter
