import React, { useState } from "react";
function Services() {
    let [count, setCount]=useState(0);
    const handleCount = () => {
    setCount(count + 1);
  };


    return(
        <div className="roww">
        <h1>I Services</h1>
        <h2>{count}</h2>
        <button onClick={handleCount}>increase</button>
        </div>
    )
}
export default Services