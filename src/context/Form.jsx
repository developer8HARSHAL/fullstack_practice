import {createContext, useState} from 'react'

export const FormContext=createContext();



export const FormProvider=(props)=>{

    const [input, setinput]=useState({name:"",age:""});
  

    return(
        <>

        <FormContext.Provider value={{input,setinput}}>
            {props.children}
        </FormContext.Provider>
        
        </>
    )

 


}