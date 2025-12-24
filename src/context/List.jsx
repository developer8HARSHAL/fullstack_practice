import React,{createContext, useState} from 'react'

export const ListContex=createContext();

export const ListProvider=({children})=>{
    const [input, setInput]=useState(null)

    return(
        <>
        <ListContex.Provider value={{input,setInput}}>
            {children}
        </ListContex.Provider>
        </>
    )

}