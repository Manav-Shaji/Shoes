import { createSlice } from "@reduxjs/toolkit";

const savedOrders = localStorage.getItem("shoeStoreOrders");
const initialState = savedOrders ? JSON.parse(savedOrders) : [];
const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    orderPlaced: (state, action) => {
      state.push(action.payload);
    },
  },
});
export const { orderPlaced } = ordersSlice.actions;
export default ordersSlice.reducer;