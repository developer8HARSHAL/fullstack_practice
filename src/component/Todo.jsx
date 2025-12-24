import React, { useState } from "react";


  export  const Todo=()=>{
    
    const [text,settext]=useState("")

    const [toggle, settoggle]=useState(false)

    const handlecheck=()=>{
      settoggle(!toggle)
      

    }

    const handletext=(e)=>{
      settext(e.target.value)

    }


    console.log("toggle: ", toggle)
    console.log("text",text)
    // console.log("settoggle: ", settoggle)




    

    return(
        <>

        <h1>To-Do List</h1>

        <input 
        onChange={handlecheck} 
        checked={toggle} 
        type="checkbox">
        </input>
        
        <input 
        type="text"
         placeholder="type task" 
         value={text}
         onChange={handletext} />

        
       <p>Task: {text} {toggle ? "✅ Done" : "❌ Not Done"}</p>




        </>
    )


}

export default Todo;