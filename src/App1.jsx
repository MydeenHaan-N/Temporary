import { useState } from "react";

function App(){
    const[first,setFirst]=useState(0);
    const[second,setSecond]=useState(0);
    const[result,setResult]=useState(0);
    const handleadd=()=>{
        setResult(0);
        setResult(Number(first)+Number(second));
    };
    const handlesubstract=()=>{
      setResult(0);
      setResult(Number(first)-Number(second));
    }
    const handlemultiple=()=>{
      setResult(0);
      setResult(Number(first)*Number(second));
    }
    const handledivide=()=>{
      setResult(0);
      setResult(Number(first)/Number(second));
    }
    
    return(
      <>
      <input type="number" onChange={(e)=>setFirst(e.target.value)} placeholder="Enter first number"></input>
      <input type="number" onChange={(e)=>setSecond(e.target.value)} placeholder="Enter the second number"></input>
      <br></br><br></br>
      <button onClick={handleadd}>Add</button>
      <button onClick={handlesubstract}>Subtract</button>
      <button onClick={handlemultiple}>Multiply</button>
      <button onClick={handledivide}>Divison</button>
      <h3>Result Value:{result}</h3>
      </>
    )
}

export default App;
