import React, { useContext } from 'react'
import { CartContext } from '../context/Cart'

export const Card=()=>{
    const Card=useContext(CartContext)
    const total=Card.item.reduce((a,b)=>a+b.price,0)
    console.log(total,"total");

    return(
        <>
        {
            Card & Card.item.map(item=>(<p>{item.name}--{item.price}</p>))

        }
        
        <h1>total,${total}</h1>
        </>
    )

}
