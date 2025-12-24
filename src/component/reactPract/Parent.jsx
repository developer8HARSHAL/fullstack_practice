// import React,{useMemo, useState} from "react";
// import Child from "./Child";


// const Parent = () => {
//     const [count,setcount]=useState(0)

//     console.log("parent_rendering")

//     const expencive=(item)=>{
//         console.log("expencive_rendering")
//         let total=0;
//         for(let i=0;i<500_000_000;i++){
//             total+=i
//         }
//         return total+item
//     }
    

//     const value=useMemo(()=>
//         expencive(100),[])
//     console.log("total", value)


//     return(
//         <>
//         <Child></Child>
//         <h1>{count}</h1>
//         <button className="h-10 w-30 bg-amber-400" onClick={()=>setcount(count+1)}>count</button>
//         <h2>{value}</h2>
//         </>
//     )
    

// }
// export default Parent







import React, { useMemo, useCallback, useState,useRef } from "react";
import Child from "./Child";

export default function Parent() {
  const [count, setCount] = useState(0);

  console.log("App rendered");

  function heavyCompute(n) {
    console.log("heavyCompute running");
    let sum = 0;
    for (let i = 0; i < 200_000_000; i++) {
      sum += i;
    }
    return sum + n;
  }

  const item=useCallback(()=>{
    console.log("item selected")
  },[])

  const result = useMemo(()=>heavyCompute(count),[count]);

  const countref=useRef(0);

  return (
    <>
      <h1>Count: {count}</h1>
      <h2>Result: {result}</h2>

      <Child onSelect={item} />

      <button onClick={() => setCount(prev=>prev+1)}>
        Increment
      </button>
<h1>{countref.current}</h1>
      <button className="h-20 w-30 bg-red-300" onClick={()=>countref.current++}>useref</button>
    </>
  );
}

