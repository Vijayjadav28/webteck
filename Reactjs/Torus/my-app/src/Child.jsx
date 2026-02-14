import React from 'react'

const Child = (props) => {
    let { demo, userData } = props;
  console.log(demo);
  console.log(userData);
  return (
    <div>
        <h1>Child component </h1>
    </div>
  )
}

export default Child