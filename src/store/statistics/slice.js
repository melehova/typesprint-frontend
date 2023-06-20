import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    speedWPM: 0,
    speedCPM: 0,
    accuracy: 0
};

export const statisticsSlice = createSlice({
    name: 'statistics',
    initialState,
    reducers: {
        setSpeedWPM: (state, { payload: { words, timeLeft, timerDuration } }) => {
            state.speedWPM = Math.ceil(words / (timerDuration - timeLeft) * 1000 * 60);
        },
        setSpeedCPM: (state, { payload: { chars, timeLeft, timerDuration } }) => {
            state.speedCPM = Math.ceil(chars / (timerDuration - timeLeft) * 1000 * 60);
        },
        resetStatistics: () => initialState,
        setAccuracy: (state, { payload: { correctChars, totalChars } }) => {
            const acc = Math.ceil(correctChars / totalChars * 100);
            state.accuracy = isNaN(acc) ? 0 : acc;
        }
    }
})

export const {
    setSpeedWPM,
    setSpeedCPM,
    resetStatistics,
    setAccuracy
} = statisticsSlice.actions

export default statisticsSlice.reducer