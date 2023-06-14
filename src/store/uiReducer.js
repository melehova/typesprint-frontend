import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    timeLeft: null,
    timerExpired: false,
    timerStarted: false,
  },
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
  },
});

export const {
  setTimeLeft,
  clearTimeLeft,
  setTimerExpired,
  setTimerStarted,
} = uiSlice.actions;
export default uiSlice.reducer;