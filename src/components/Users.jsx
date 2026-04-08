import axios from 'axios'
import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
function Users() {
   const [data, setData] = useState([])
   console.log(data )
   const getUser=async () => {
    try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/users")
            setData(res.data)
    } catch (error) {
        console.log(error)
    }
   }
   useEffect(()=>{
    getUser()
   },[])
   
    return (
        <div className=' bg-amber-200  flex flex-col gap-4'>
       {
        data.map(el=>{
            return(
                <div key={el.id} className=' bg-amber-700'>
                   
                   
                   <Link to={`/users/:${el.id}`}>
                   
                    <h1>Username : {el.username}</h1>
                    <h1>Name : {el.name}</h1>
                   </Link>
                    
                
                    
                    
                </div>
            )
        })
       }   
            
              
               
         
        
         
        </div>
    )
}

export default Users
