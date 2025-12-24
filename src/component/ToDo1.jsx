import React,{useState} from "react";


export default function ToDo1(){
    const [list, setList]=useState('')
    const [text,setText]=useState(false)

    return(

        <>
        <h1>TO-DO</h1>
        <input checked={text} type="checkbox" onChange={(e)=>setText(e.target.checked)}  />
        <input value={list} type="text" onChange={(e)=>setList(e.target.value)}/>
        <h1>{text? `task done ${list}` : "not done" }</h1>
        </>
    )
}
    
