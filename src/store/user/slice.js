import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    userProfile: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action) => {
        console.log('set profile', action.payload);
      state.userProfile = action.payload;
    },
    clearUserProfile: (state) => {
        state.userProfile = null;
    }
  },
});

export const { setUserProfile, clearUserProfile } = userSlice.actions;
export default userSlice.reducer;
