import React from 'react'
import { useState,useEffect } from 'react'

import { useParams,useNavigate } from 'react-router-dom'

function UserDetails() {
    const {id} = useParams();
    const[user,setUser]=useState(null);
   

    useEffect(()=>{
        fetch(`https://dummyjson.com/users/${id}`)
        .then(res=>res.json())
        .then(data=>setUser(data))
    },[id])
    if(!user) return <p>Loading</p>
  return (
    <div>
        <h2>UserDetails</h2>
        <div>
             <h2>{user.firstName} {user.lastName}</h2>
            <img src={user.image}/>
            <p>Email:{user.email}</p>
            <p>Phone:{user.phone}</p>
        </div>
    </div>
  )
}

export default UserDetails