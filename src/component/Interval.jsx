import React, { useEffect, useState } from "react";


export default function Interval(){

    const [second,setSecond]=useState(0)
    const [time, setTime]=useState(false)

    const start=()=>{setTime(true)}
    const stop=()=>{setTime(false)}

   useEffect(()=>{
    let id;

    if(time){
        id=setInterval(() => {
            setSecond(prev=>prev+1)
            console.log("time",time)
        }, 1000);
    }

    return()=>{
        clearInterval(id)
            console.log("time",time)

    }


   },[time])

    return(
        <>
        <h1>time:{second} </h1>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        </>
    )
}