import { createSlice } from "@reduxjs/toolkit";

export const ORDER_STATUSES = [
  "PLACED",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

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
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      if (!ORDER_STATUSES.includes(status)) {
        return;
      }

      const order = state.find((item) => item.id === orderId);
      if (!order || order.orderStatus === status) {
        return;
      }

      order.orderStatus = status;
      order.orderHistory = [
        ...(order.orderHistory || []),
        {
          status,
          message: `Order status updated to ${status}`,
          date: new Date().toISOString(),
        },
      ];
    },
  },
});
export const { orderPlaced, updateOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;