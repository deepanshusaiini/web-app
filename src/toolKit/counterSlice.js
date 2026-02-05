// features/counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: { value: 0 },
    reducers: {
        increment: (state) => {
            state.value += 1; // looks mutable but is safe
        },
        decrement: (state) => {
            state.value -= 1;
        }
    }

});
// console.log('this is counterslice page')
const array = [1, 'deepanshu', { name: 'roni' }, true, null, undefined]
// console.log(array)
export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
