import { createSlice } from "@reduxjs/toolkit";
const loadTheme = () => {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read saved theme.", error);
    return "light";
  }
};

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: loadTheme(),
  },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
  },
});
export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
