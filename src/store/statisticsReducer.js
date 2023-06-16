import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    speedWPM: 0,
    speedCPM: 0,
    accuracy: 0
};

const statisticsReduser = createSlice({
    name: 'statistics',
    initialState,
    reducers: {
        setSpeedWPM: (state, { payload: { words, timeLeft, timerDuration } }) => {
            state.speedWPM = Math.ceil(words / (timerDuration - timeLeft) * 1000 * 60);
        },
        resetStatistics: () => initialState,
        setAccuracy: (state, { payload: { correctChars, totalChars } }) => {
            state.accuracy = Math.ceil(correctChars / totalChars * 100);
        }
    }
})

export const {
    setSpeedWPM,
    resetStatistics,
    setAccuracy
} = statisticsReduser.actions

export default statisticsReduser.reducer