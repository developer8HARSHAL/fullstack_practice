import React,{useState} from 'react'
import { ListContex } from '../../context/List';
import { useContext } from 'react'

export const Pract1=()=>{
console.log("contex reached")
    const {input,setInput}=useContext(ListContex)

console.log("contex skiped")


    return(
        <>
        <h1>Contex</h1>
        <input value={input} onChange={(e)=>setInput(e.target.value)}></input>
        </>

    )
}

export default Pract1