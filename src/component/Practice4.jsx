import React,{useState} from "react";


export default function Practice3(){
    const [message,setMessage]=useState("Click search to fetch weather!")

    const handlesubmit=(e)=>{
        e.preventDefault()

        console.log("Fetching weather data...")



            return new Promise((resolve, reject)=>{
                setTimeout(() => {
                    let random=Math.random()
                    if(random<1){
                        console.log(random)
                        resolve("☀️ Weather: Sunny, 28°C")

                    }
                    else{
                        reject("❌ Failed to fetch weather data.")
                        console.log(random)

                    }
                    
                }, 1000);

            })


            .then((message)=>{console.log("📦 Operation complete",message)
                setMessage(message)})
            .catch((error)=>{console.log("failed to load",error)
                setMessage(error)})



    }


 

   
    return(
        <>
        <h1>{message}</h1>
        <button onClick={handlesubmit}>search</button>
       
        </>
    )
}