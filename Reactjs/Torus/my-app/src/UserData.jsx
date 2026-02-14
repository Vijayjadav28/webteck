import React, { useState } from 'react'

const UserData = () => {
   let [name,setName]=useState("john");
   let [age,setAge]=useState(10);
   let userUpdate = ()=>{
    setName("smith");
    setAge(20);
   }
  return (
    <div>
        <h2>UserData</h2>
        <h3>Name:{name}</h3>
        <h3>Age:{age}</h3>
        <button onClick={userUpdate}>Update</button>
    </div>
  )
}

export default UserData