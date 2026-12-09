import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import userReducer from "./userSlice.js";

const savedUser = localStorage.getItem("shoeStoreUserState");
const store = configureStore({
  reducer: {
    products: productsReducer,
    user: userReducer,
  },
  preloadedState: savedUser ? { user: JSON.parse(savedUser) } : undefined,
});
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("shoeStoreUserState", JSON.stringify(state.user));
  localStorage.setItem("shoeStoreProducts", JSON.stringify(state.products));
});

export default store;
