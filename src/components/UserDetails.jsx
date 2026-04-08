import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function UserDetails() {
    const {id} =useParams()
    const [user,setUser]=useState(null)
    console.log(user)
    useEffect(()=>{
        const getUser =async ()=>{
            try {
                const res= await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
                setUser(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        getUser()
    },[])
  return (
    <div>

    </div>
  )
}

export default UserDetails
