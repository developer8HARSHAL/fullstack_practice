import React, { useState } from 'react'


export function Weather(){

    const [loc,setLoc]=useState("")
    const [result, setresult]=useState("")
console.log("start")


   const handlesubmit=async(e)=>{
    e.preventDefault()

    try{
    const res= await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${loc}`)
    const data=await res.json()
    setresult(data)
    console.log("data",data)
    }
    catch(err){
        console.log(err)

    }
    
    

   }

console.log("end")


    return(

        <>
        <h1>Weather App {result}</h1>

        <label>enter your location</label>
        <form onSubmit={handlesubmit} >
        <input type="text" value={loc} onChange={((e)=>setLoc(e.target.value))} className='h-20 w-80 bg-amber-200 border-2'/>
        <button type='submit' className='h-10 w-40 bg-amber-500'>click</button>
        </form>
        https://geocoding-api.open-meteo.com/v1/search?name=${loc}
        </>
    )

}

export default Weather;