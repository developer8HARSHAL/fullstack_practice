import { createSlice } from "@reduxjs/toolkit";

export const emailSlice=createSlice({
    name:"email",
    initialState:{
        userform:{
        name:"",
        age:"",
        password:""
        }
    },
    reducers:{
        adddetails:(state,action)=>{
            const {field,value}=action.payload
            state.userform[field]=value
        }

    }
})

export const {adddetails} =emailSlice.actions
export default emailSlice.reducer