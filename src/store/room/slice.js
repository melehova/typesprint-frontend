import { createSlice } from "@reduxjs/toolkit";
import { createRoomThunk } from "./thunk";
import { darkColors } from "../../assets/colors";
import { shuffle } from "../../utils/shuffleArray";

const colors = shuffle(Object.keys(darkColors));

const initialState = {
    id: null,
    created: false,
    members: [],
    state: null,
    hostMember: null,
    game: {
        words: [],
        typedWords: [],
        typedPart: '',
        currentWord: '',
        isCompleted: false,
        isCorrect: true,
        correctChars: 0,
        totalTypedChars: 0,
        totalChars: 0,
    }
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
        setRoom: (state, { payload: { members, ...rest } }) => {
            const membersIds = Object.values(state.members).map(m => m.userId);
            return {
                ...state,
                hostMember: members[rest.host],
                members: Object.values(members).map((e, i) => {
                    if (!(e.userId in membersIds)) {
                        e.color = colors[i % colors.length];
                    }
                    [e.fullName, e.name] = [e.name, e.name.split(' ')[0]]
                    return e;
                }),
                ...rest
            };
        }
    },
    extraReducers: builder =>
        builder
            .addCase(createRoomThunk.fulfilled, (state, { payload: { roomId } }) => {
                state.created = true;
                state.id = roomId;
            })
            .addCase(createRoomThunk.rejected, (state) => {
                state.created = false;
                state.id = null;
            })
})

export const {
    setRoomId,
    clearRoom,
    addMember,
    setRoom
} = roomSlice.actions;

export default roomSlice.reducer;