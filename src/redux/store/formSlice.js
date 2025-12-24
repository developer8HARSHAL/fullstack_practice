import {createSlice} from '@reduxjs/toolkit'

export const formSlice=createSlice({
    name:"form",
    initialState:[],
    reducers:{
        addname:(state,action)=>{state.push(action.payload)}
    }
})
export const {addname}=formSlice.actions
export default formSlice.reducer