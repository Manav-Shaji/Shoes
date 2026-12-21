import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.js";
import ordersReducer from "./ordersSlice.js";
import productsReducer from "./productsSlice.js";
import userReducer, {
  resolveUserRole,
  resolveUserStatus,
} from "./userSlice.js";
import themeReducer from "./themeSlice.js";
function loadSavedUserState() {
  try {
    const savedUser = localStorage.getItem("shoeStoreUserState");
    if (!savedUser) {
      return undefined;
    }

    const parsedUserState = JSON.parse(savedUser);
    if (
      parsedUserState === null ||
      typeof parsedUserState !== "object" ||
      !Array.isArray(parsedUserState.users)
    ) {
      console.error("Saved user state has an invalid shape.");
      return undefined;
    }

    const users = parsedUserState.users
      .filter((user) => {
        const isValidUser =
          user !== null &&
          typeof user === "object" &&
          typeof user.email === "string";
        if (!isValidUser) {
          console.error("Invalid saved user entry was ignored.");
        }
        return isValidUser;
      })
      .map((user) => {
        const email = user.email.trim().toLowerCase();
        return {
          ...user,
          id: user.id || `USR-${encodeURIComponent(email)}`,
          email,
          role: resolveUserRole(user.role),
          status: resolveUserStatus(user.status),
        };
      });

    const currentUser = parsedUserState.currentUser;
    const isValidCurrentUser =
      currentUser !== null &&
      typeof currentUser === "object" &&
      typeof currentUser.email === "string";

    if (currentUser && !isValidCurrentUser) {
      console.error("Invalid saved current user was ignored.");
    }

    const registeredCurrentUser = isValidCurrentUser
      ? users.find(
          (user) => user.email === currentUser.email.trim().toLowerCase(),
        )
      : null;

    return {
      ...parsedUserState,
      users,
      currentUser:
        registeredCurrentUser && registeredCurrentUser.status !== "Inactive"
          ? {
              ...currentUser,
              id: registeredCurrentUser.id,
              email: currentUser.email.trim().toLowerCase(),
              role: registeredCurrentUser.role,
              status: registeredCurrentUser.status,
            }
          : null,
    };
  } catch (error) {
    console.error("Could not parse saved user state.", error);
    return undefined;
  }
}

const preloadedUserState = loadSavedUserState();
const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
    products: productsReducer,
    user: userReducer,
    theme: themeReducer,
  },
  preloadedState: preloadedUserState ? { user: preloadedUserState } : undefined,
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem("shoeStoreUserState", JSON.stringify(state.user));
    localStorage.setItem("shoeStoreProducts", JSON.stringify(state.products));
    localStorage.setItem("cartItems", JSON.stringify(state.cart));
    localStorage.setItem("shoeStoreOrders", JSON.stringify(state.orders));
    localStorage.setItem("theme", state.theme.mode);
  } catch (error) {
    console.error("Could not save store state to localStorage.", error);
  }

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});
export default store;
