import React, { useEffect, useState } from "react";
function Women(){
let [users, setUsers] = useState([])

useEffect(() => {
    const fetchData = async () => {
        let res = await fetch("http://localhost:3004/women")
        let data = await res.json()
        console.log(data)
        setUsers(data)
    }
    fetchData()
}, [])

    return(
            <div className='rowwww'>
            <h1>Away from Men</h1>

            {users.map((user) => {
                let {id, name, price} = user
                return(
                    <div className="col-md-3" >
                        <h4>{id}</h4>
                        <h4>{name}</h4>
                        <p>{price}</p>
                    </div>
                )
            })}
        </div>
    )
}
export default Women;