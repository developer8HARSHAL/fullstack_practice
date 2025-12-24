import React, {useState} from 'react';
import {createContext} from 'react'


export const CountContext=createContext();

export const CountProvider=({children})=>{
  const [count,setcount]=useState(0);

  const positive=()=>setcount(prev=>prev+1);
  const negative=()=>setcount(prev=>prev-1);
  const reset=()=>setcount(0);

  return(
    <CountContext.Provider value={{count,positive,negative,reset}}>
      {children}
    </CountContext.Provider>
  )
  
}

