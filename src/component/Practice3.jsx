import React from "react";

export default function Practice3(){

    const handleorder=(e)=>{
        e.preventDefault()
        console.log("🛒place the order........")

        const step=((message,delay)=>{
            return new Promise((resolve, reject)=>{

            setTimeout(() => {
                if(Math.random()<0.1){
                    reject("rejected")
                }
                else{
                    console.log(message)
                   function data(){
                    fetch('http://localhost:5173/?')
                   } 
                   console.log("data: ",data.json())

                    resolve()
                }
                

            }, delay);
        })

        })
    

        step("order recevied",1000)
        .then(()=>step("Food is being prepared.",3000))
        .then(()=>step("Food is out for delivery.",2000))
        .then(()=>step("✅Food delivered!",1000))

        .catch((err)=>console.log(err))
        

    }


    return(
        <>
        <button onClick={handleorder}>place order</button>
        
        </>
    )
}