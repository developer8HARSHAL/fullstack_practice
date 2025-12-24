import React, { useContext } from 'react'
import { CartContext } from '../context/Cart';


export const List = (props) => {
    const Cart = useContext(CartContext)
    console.log(Cart, "cart");
    return (
        <>
            <div className="item-list">
                <h1>{props.name}</h1>
                <p>{props.price}</p>
                <button
                    onClick={() => {
                        Cart.setitem(
                            [...Cart.item, { name: props.name, price: props.price },])
                    }}>
                    add to cart</button>

                <h1 >total amount</h1>

            </div>
        </>
    )
}