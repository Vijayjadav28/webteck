import React, { useState } from 'react'

const EventHandling = () => {
    let [count,setCount]=useState(0);
  return (
    <div>
        <h1>EventHandling</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>Add</button>
    </div>
  )
}

export default EventHandling