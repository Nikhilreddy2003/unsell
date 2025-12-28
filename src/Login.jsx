import React, { useState } from "react";
import adidas from './assets/images/adidas.png'
import burberry from './assets/images/burberry.png'
import champion from './assets/images/champion.png'
import chanel from './assets/images/chanel.png'
import hermes from './assets/images/hermes.png'
import hm from './assets/images/hm.png'
import lacoste from './assets/images/lacoste.png'
import levis from './assets/images/levis.png'
import lv from './assets/images/lv.jpeg'
import nike from './assets/images/nike.png'
import northface from './assets/images/northface.png'
import supreme from './assets/images/supreme.png'

function Login() {
    let [users, setUsers] = useState([
        {
        image:adidas,
        name:"Adidas",
    },
     {
        image:burberry,
        name:"Burberry",

    },
     {
        image:champion,
        name:"Champion",

    },
    {
        image:chanel,
        name:"Chanel",
 
    },
     {
        image:hermes,
        name:"Hermes",

    },
     {
        image:hm,
        name:"H&M",

    }, {
        image:lacoste,
        name:"Lacoste",
    },
     {
        image:levis,
        name:"Levis",
    },
     {
        image:lv,
        name:"LV",
    },
    {
        image:nike,
        name:"Nike",

    },
     {
        image:northface,
        name:"NorthFace",
    },
     {
        image:supreme,
        name:"Supreme",
    }

    ])

    return(
        <div className='row'>
        {users.map((user)=>{

            return(
                <div className='col-md-3'>
                    <img src={user.image}/>
                    <h1>{user.name}</h1>
                        <p>{user.email}</p>
                        <p>{user.password}</p>
                    
                </div>
            )
        })}
        </div>
    )
}
export default Login