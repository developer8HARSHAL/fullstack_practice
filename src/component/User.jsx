import React, {useState,useEffect} from 'react'
import userdata from './userdata.json'


export default function User(){

    const [loading, setLoading]=useState(true)
    const [user, setuser]=useState(null)


    useEffect(()=>{
            setLoading(false)
            setuser(userdata)
            console.log("user data", userdata)

        
    },[])
    if(loading) return <h1>loading.....</h1>

    



    return(
        <>
        
        <h1>name:{userdata[0].name}</h1>
        <h2>email{userdata[0].email}</h2>
        <button onClick={() => setUser(userdata)}>Reload</button>

        </>
    )
}