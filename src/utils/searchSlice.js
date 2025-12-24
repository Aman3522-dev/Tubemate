import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name:"search",
    initialState: {
    },
    reducers: {
        cacherResults: (state, action) => {
            state= Object.assign(state, action.payload);
        }
    }
})

export const { cacherResults } = searchSlice.actions;
export default searchSlice.reducer;
