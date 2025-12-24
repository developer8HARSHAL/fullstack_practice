import { createSlice } from "@reduxjs/toolkit";

export const countSlice=createSlice({
    name:"counter",
    initialState:{value:0},
    reducers:{
        addcounter:(state)=>{state.value+=1},
        minuscounter:(state)=>{state.value-=1}

    }
})

export const {addcounter,minuscounter}=countSlice.actions
export default countSlice.reducer