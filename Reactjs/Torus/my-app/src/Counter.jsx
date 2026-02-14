import React, { useState } from 'react'

const Counter = () => {
    let [count, setCount] = useState(0);
    let increment = ()=>{
        setCount(count+1);
    }
    let decrement = ()=>{
        setCount(count-1);
    }
    let reset = ()=>{
        setCount(0);
    }
    console.log(count);
  return (
    <div>
        <h1>Count:{count}</h1>
        <button onClick={increment}>Increase</button>
        <br />
        <br />
        <button onClick={decrement}>Decrease</button>
        <br />
        <br />
        <button onClick={reset}>reset</button>
    </div>
  )
}

export default Counter