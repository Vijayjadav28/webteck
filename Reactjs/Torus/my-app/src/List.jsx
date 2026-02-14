import React from 'react'

const List = () => {
    let cricketers=[
        "virat","rohit","asvin"
    ]
  return (
    <div>
        <h1>Cricketers</h1>
        <ol>
            {cricketers.map((bat,index)=>{
              return <li key={index}>{bat}</li>
            })}
        </ol>
    </div>
  )
}

export default List