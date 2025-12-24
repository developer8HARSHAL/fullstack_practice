import React from "react";

export default function Map(){


    const data=
    [
        {
        id:1,
        name:"harshal",
        email:"harshalpinge@gmail.com"
        },
        {
        id:2,
        name:"james",
        email:"james@gmail.com"       
        }
    ]




    return(

        <>
        {data.map((item , index)=>(
            <div key={item.id}>
            <h1>name: {item.name}</h1>
            <h1>email: {item.email}</h1>


            </div>


        ))}
        </>
    )

}


// <>
//       {data.map((item, index) => (
//         <div key={item.id}>
//           <h1>Name: {item.name}</h1>
//           <p>Email: {item.email}</p>
//         </div>
//       ))}
//     </>