import { createSlice } from "@reduxjs/toolkit";
import { createRoomThunk } from "./thunk";

const initialState = {
    id: null,
    created: false,
};

export const roomSlice = createSlice({
    name: 'room',
    initialState,
    reducers: {
        setRoomId: (state, { payload: id }) => {
            state.id = id;
            state.created = true;
        },
        clearRoom: () => initialState,
    },
    extraReducers: builder =>
        builder.addCase(createRoomThunk.fulfilled, (state, { payload: { roomId } }) => {
            state.created = true;
            state.id = roomId;
        })
})

export const {
    setRoomId,
    clearRoom } = roomSlice.actions;

export default roomSlice.reducer;