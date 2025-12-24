import React, { useEffect } from "react";

export default function Practice() {

    useEffect(()=>{
        console.log("downloading.........")

        const download=new Promise((resolve, reject)=>{ 
        const success=false;

        setInterval(() => {
            if(success){
                console.log("downloaded")
            }
            else{
                console.log("not downloaded")
            }
            
        },3000);


        download
        .then((message)=>{console.log(message)})
        .catch((error)=>console.log(error))


        })
    }, [])





  


 
  return <h1>Check the console 👀</h1>;
}
