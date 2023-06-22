import { createSlice } from "@reduxjs/toolkit";
import { createRoomThunk } from "./thunk";

const initialState = {
    id: null,
    created: false,
    members: []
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
        addMember: (state, { payload: id }) => {
            state.members.push(id);
        },
        setMembers: (state, { payload: members }) => {
            state.members = Object.values(members);
        },
        setRoom: (state, { payload: {members, ...rest} }) => {
            return {
                ...state,
                members: Object.values(members),
                ...rest
            };
        }
    },
    extraReducers: builder =>
        builder.addCase(createRoomThunk.fulfilled, (state, { payload: { roomId } }) => {
            state.created = true;
            state.id = roomId;
        })
})

export const {
    setRoomId,
    clearRoom,
    addMember,
    setRoom
} = roomSlice.actions;

export default roomSlice.reducer;