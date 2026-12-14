import { createSlice } from "@reduxjs/toolkit";

const counterslice = createSlice({
    name:'counter',
    initialState:0,
    reducers: {
        increment: (state, action)=>{
            return state + 1
        },
        reset: (state, action)=>{
            return state = 0
        }
    }
    


})
export const {increment, reset} = counterslice.actions
export default counterslice.reducer