import { createSlice } from "@reduxjs/toolkit";

export const USER_ROLES = ["admin", "seller", "user"];
export const ADMIN_EMAIL = "manavshaji2002@gmail.com";

export function resolveUserRole(email, role) {
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail === ADMIN_EMAIL) {
    return "admin";
  }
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
        email,
        role: resolveUserRole(email, "user"),
        status: resolveUserStatus(action.payload.status),
      });
    },
    userLogin(state, action) {
      const email = action.payload.email.trim().toLowerCase();
      state.currentUser = {
        ...action.payload,
        email,
        role: resolveUserRole(email, action.payload.role),
        status: resolveUserStatus(action.payload.status),
      };
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      const normalizedEmail = email.trim().toLowerCase();
      if (!USER_ROLES.includes(role) || normalizedEmail === ADMIN_EMAIL) {
        return;
      }
      const user = state.users.find(
        (registeredUser) =>
          registeredUser.email.trim().toLowerCase() === normalizedEmail,
      );
      if (!user) {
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
        !["Active", "Inactive"].includes(status) ||
        normalizedEmail === ADMIN_EMAIL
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
