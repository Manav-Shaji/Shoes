import { createSlice } from "@reduxjs/toolkit";
import { products as starterProducts } from "../data/products.js";

const STORAGE_KEY = "shoeStoreProducts";
function loadProducts() {
  const savedProducts = localStorage.getItem(STORAGE_KEY);
  return savedProducts ? JSON.parse(savedProducts) : starterProducts;
}
const productsSlice = createSlice({
  name: "products",
  initialState: loadProducts(),
  reducers: {
    productAdded(state, action) {
      const newProduct = {
        ...action.payload,
        id: state.length ? Math.max(...state.map((p) => p.id)) + 1 : 1,
      };
      state.push(newProduct);
    },
    productUpdated(state, action) {
      const { id, updates } = action.payload;
      const productIndex = state.findIndex((product) => product.id === id);
      if (productIndex === -1) {
        return;
      }
      state[productIndex] = { ...state[productIndex], ...updates, id };
    },
    productDeleted(state, action) {
      return state.filter((product) => product.id !== action.payload);
    },
  },
});

export const {
  productAdded,
  productUpdated,
  productDeleted,
} = productsSlice.actions;
export default productsSlice.reducer;
