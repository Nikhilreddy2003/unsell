import React, { useEffect, useState } from "react";
function Men() {
let [users, setUsers] = useState([])


useEffect(()=>{
const fetchData = async () =>{
    let res = await fetch("http://localhost:3004/men")
    let data = await res.json()
    console.log(data)
    setUsers(data)
}
fetchData()
},[])
 return(
   <div className="rowww">
   <h1> For Men</h1>
   
   {users.map((user)=>{
    let {id,name,price} = user
    return(
        <div className="col-md-3">
        <h4>{id}</h4>
         <p>{name}</p>
           <p>{price}</p>
           
            </div>
    )
   })}
   </div>    
    )
}
export default Men