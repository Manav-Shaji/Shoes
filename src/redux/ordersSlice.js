import { createSlice } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    const savedOrders = localStorage.getItem("shoeStoreOrders");
    if (!savedOrders) {
      return [];
    }
    const parsedOrders = JSON.parse(savedOrders);
    return Array.isArray(parsedOrders) ? parsedOrders : [];
  } catch (error) {
    console.error("Could not parse saved orders.", error);
    return [];
  }
};

const ordersSlice = createSlice({
  name: "orders",
  initialState: loadOrders(),
  reducers: {
    orderPlaced: (state, action) => {
      state.push(action.payload);
    },
  },
});
export const { orderPlaced } = ordersSlice.actions;
export default ordersSlice.reducer;