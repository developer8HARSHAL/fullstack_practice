import React,{ useState, useEffect, use, useRef} from "react";
import reducer from "../redux/store/counterSlice";


export default function Trial(){

  const [time, setTime]=useState(0)
  const [loading, setLoading]=useState(false)
  let loadingid=useRef(null)
  const inputid=useRef(null)

  useEffect(()=>{
    if(loading){
      loadingid.current=setInterval(()=>{
        setTime(prev=>prev+1)
        if(inputid.current){
        inputid.current.focus()

        }
      console.log("timert:", time)
      console.log("loading",loading)


      },1000)
    }
    return()=>{
      clearInterval(loadingid.current)
      console.log("timert:", time)
    }
  },[loading])

      // console.log("timert:", time)
      // console.log("loading",loading)



  return(
    <>
    <h1>timer: {time}</h1>
    <button onClick={()=>{setLoading(true)}}>start</button>
    <button onClick={()=>{setLoading(false)}}>stop</button>


    <input ref={inputid} type="text" />
    </>
  )

}


