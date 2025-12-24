import React, { useState } from 'react';
import {createContext} from 'react';

export const CartContext=createContext();


export const CartProvider=(props)=>{

const [item, setitem]=useState([]);

  return(
    <CartContext.Provider value={{item, setitem}}>
      {props.children}
    </CartContext.Provider>


  )
}