import React, {useState} from "react";


export const Count2=()=>{

    const [count, setcount]=useState(0)
     console.log("count",count)

    const increment=()=>{
        setcount(prev=>{
            if(count>=10){
                alert("reached max limit")
                return prev
            }
        return prev+1

        })
    }


//     setcount(count + 1)
// if (count >= 10) {
//   alert("you have reached the max limit, without async")
// }

//     }
 console.log("count",count)

 const decrement=()=>{
        setcount(prev=>{
            if(count<=0){
                alert("reached min limit")
                return prev
            }
        return prev-1

        })
    }


    return(

        <>
        <h1>count {count}</h1>
        <button onClick={increment}>increment</button>
        <button onClick={decrement} >decrement</button>

        </>
    )



}
