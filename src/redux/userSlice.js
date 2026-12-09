import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
  },
  reducers: {
    userRegister(state, action) {
      state.users.push(action.payload);
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
  },
});
export const { userRegister, userLogin, userLogout } = userSlice.actions;
export default userSlice.reducer;
