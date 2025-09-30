import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


interface UserState {
  interests: string[];
  // you can extend this for dependents, name, age, etc.
}

const initialState: UserState = {
  interests: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setInterests: (state, action: PayloadAction<string[]>) => {
      state.interests = action.payload;
    },
    resetUser: () => initialState,
  },
});

export const { setInterests, resetUser } = userSlice.actions;
export default userSlice.reducer;
