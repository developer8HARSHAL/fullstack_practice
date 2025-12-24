import React, { useContext } from "react";
import { FormContext } from "../context/Form";

export const Login=()=>{
    const {input,setinput}=useContext(FormContext);
    
    const handleform=(e)=>{
        const {name,value}=e.target
        e.preventDefault();
       setinput({...input ,[name]:value})

    }
    const handlesubmit=(e)=>{
        e.preventDefault();

       alert(`name:${input.name},age:${input.age}`)
       console.log("form data",input)


    }

    return(
        <>

        <form onSubmit={handlesubmit}>
            <label>your name
            <input type="text" name="name" placeholder="enter name" value={input.name} onChange={handleform} />
            </label>
            <label>your age
            <input type="number" name="age" placeholder="enter age" value={input.age} onChange={handleform} />
            </label>
            <button type="submit">submit</button>

        </form>

        <div>
            {
                input.name && input.age &&(
                    <li>{input.name}--{input.age}</li>
                )
            }
        </div>

        </>
    )

}