import React from "react";
import Child from "./Child";

const Parent = () => {
  let userData = () => ({
    name: "umang",
    age: 21,
    role: "react Developer",
   } );
  return (
    <div>
      <h1>Parent Component</h1>
      <Child demo="data coming from parent componet" userData={userData}/>
    </div>
  );
};

export default Parent;
