import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Practice(){

    const [email,setEmail]=useState("")
    const [password, setPassword]=useState("")

    
    
    const handlesubmit=(e)=>{
        e.preventDefault()
        
  
        const login=new Promise((resolve, reject)=>{

         const emailf="harshalpinge@gmail.com"
         const passwordf="harshal2"
            setTimeout(() => {

          
            if(email===emailf && password===passwordf){
                resolve("✅ successfully Logedin")
                
            }
            else{
                reject("❌invalid credentials")
            }
 
                
            }, 2000);

       
        })

         login
        .then((message)=>{console.log(message)})
        .catch((error)=>{console.log(error)})
        .finally(() => console.log("🧹 Done checking"));
    }

       





    return(
        <>
        <h1>login form</h1>

        <form onSubmit={handlesubmit}>

        <label>email</label>
        <input type="email" placeholder="enter email" value={email} onChange={((e)=>setEmail(e.target.value))}/>

        <label>password</label>
        <input type="password" placeholder="enter password" value={password} onChange={((e)=>setPassword(e.target.value))}/>

        <button type="submit">submit</button>

        </form>

        
        
        </>
    )

}