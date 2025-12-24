import './App.css'
import {List} from './component/List'
import { Login } from './component/login'
import { useSelector, useDispatch } from "react-redux";
import { addcounter, minuscounter } from './redux/store/counterSlice'
import {addname} from './redux/store/formSlice'
import {  adddetails } from './redux/store/emailSlice';
import { useState } from 'react';
import { list } from 'postcss';


function App() {
  const dispatch=useDispatch();
  const userform=useSelector((state)=>state.email.userform)//


  const [name,setname]=useState("")
  const [age,setage]=useState("")
  const [password,setpassword]=useState("")


  const handlesubmit=(e)=>{
    e.preventDefault()
    if (!name.trim() || !age.trim() || !password.trim()) return
    (dispatch(adddetails({field:"name",value:name})))
    (dispatch(adddetails({field:"age",value:age})))
    (dispatch(adddetails({field:"password",value:password})))

    setname("")
    setage("")
    setpassword("")


  }
  console.log("adddetails: ",userform)

  return (
    <>
     

 <div>
  <form onSubmit={handlesubmit}>
    <label>name</label>
    <input type="text" value={name} placeholder='enter name' onChange={(e)=>setname(e.target.value)} />
    <label>age</label>
    <input type="number" value={age} placeholder='enter age' onChange={(e)=>setage(e.target.value)} />
    <label> password</label>
   <input
  type="password"
  value={password}
  onChange={(e) => {
    console.log("Typing password:", e.target.value);
    setpassword(e.target.value);
  }}
/>

    <button type='submit'>click me </button>
  </form>

 </div>

 <div>
<ul>
  {Object.entries(userform).map(([key, value], i) => (
    <li key={i}>
      <strong>{key}</strong>: {value || "—"}
    </li>
  ))}
</ul>

 </div>




     
    </>
  )
}

export default App
