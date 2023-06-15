import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    timeLeft: null,
    timerExpired: false,
    timerStarted: false,
    timerDuration: 60 * 1000,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setTimeLeft: (state, action) => {
            state.timeLeft = action.payload;
        },
        clearTimeLeft: (state) => {
            state.timeLeft = null;
        },
        setTimerExpired: (state, action) => {
            state.timerExpired = action.payload;
        },
        setTimerStarted: (state, action) => {
            state.timerStarted = action.payload;
        },
        resetTimer: (state) => {
            const { timeLeft, timerExpired, timerStarted, timerDuration } = initialState;
            return state = {
                ...state,
                timeLeft, timerExpired, timerStarted, timerDuration
            }
        },
        clearUiSlice: () => initialState,
    },
});

export const {
    setTimeLeft,
    clearTimeLeft,
    setTimerExpired,
    setTimerStarted,
    resetTimer,
    clearUiSlice,
} = uiSlice.actions;
export default uiSlice.reducer;