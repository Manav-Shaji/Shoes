import { createSlice } from "@reduxjs/toolkit";
export const USER_ROLES = ["admin", "seller", "user"];
export function resolveUserRole(role) {
  return USER_ROLES.includes(role) ? role : "user";
}
export function resolveUserStatus(status) {
  return status === "Inactive" ? "Inactive" : "Active";
}
const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
  },
  reducers: {
    userRegister(state, action) {
      const email = action.payload.email.trim().toLowerCase();
      state.users.push({
        ...action.payload,
        id: `USR-${Date.now()}-${state.users.length + 1}`,
        email,
        role: resolveUserRole("user"),
        status: resolveUserStatus(action.payload.status),
      });
    },
    userLogin(state, action) {
      const email = action.payload.email.trim().toLowerCase();
      state.currentUser = {
        ...action.payload,
        email,
        role: resolveUserRole(action.payload.role),
        status: resolveUserStatus(action.payload.status),
      };
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      const normalizedEmail = email.trim().toLowerCase();
      if (!USER_ROLES.includes(role)) {
        return;
      }
      const user = state.users.find(
        (registeredUser) =>
          registeredUser.email.trim().toLowerCase() === normalizedEmail,
      );
      if (!user) {
        return;
      }
      if (user.role === "admin") {
        return;
      }
      user.role = role;
      if (
        state.currentUser?.email?.trim().toLowerCase() === normalizedEmail
      ) {
        state.currentUser.role = role;
      }
    },
    changeUserStatus(state, action) {
      const { email, status } = action.payload;
      const normalizedEmail = email.trim().toLowerCase();
      if (
        !["Active", "Inactive"].includes(status)
      ) {
        return;
      }
      const user = state.users.find(
        (registeredUser) =>
          registeredUser.email.trim().toLowerCase() === normalizedEmail,
      );
      if (!user) {
        return;
      }
      if (user.role === "admin") {
        return;
      }
      user.status = status;
      if (
        state.currentUser?.email?.trim().toLowerCase() === normalizedEmail
      ) {
        state.currentUser.status = status;
        if (status === "Inactive") {
          state.currentUser = null;
        }
      }
    },
    userLogout(state) {
      state.currentUser = null;
    },
  },
});
export const {
  userRegister,
  userLogin,
  changeUserRole,
  changeUserStatus,
  userLogout,
} = userSlice.actions;
export default userSlice.reducer;
