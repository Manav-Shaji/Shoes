import { createSlice } from "@reduxjs/toolkit";
const loadOrders = () => {
  const orders = localStorage.getItem("shoeStoreOrders");
  return orders ? JSON.parse(orders) : [];
};
const ordersSlice = createSlice({
  name: "orders",
  initialState: loadOrders(),
  reducers: {
    orderPlaced(state, action) {
      state.push(action.payload);
    },
  },
});
export const { orderPlaced } = ordersSlice.actions;
export default ordersSlice.reducer;
