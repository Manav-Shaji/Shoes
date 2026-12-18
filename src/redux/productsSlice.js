import { createSlice } from "@reduxjs/toolkit";
import { starterProducts } from "../data/products.js";
const STORAGE_KEY = "shoeStoreProducts";
function isValidProduct(product) {
  return (
    product !== null &&
    typeof product === "object" &&
    Number.isFinite(product.id) &&
    typeof product.name === "string" &&
    typeof product.brand === "string" &&
    typeof product.category === "string" &&
    Number.isFinite(product.price) &&
    Number.isFinite(product.rating) &&
    Number.isFinite(product.stock) &&
    typeof product.image === "string"
  );
}
function loadProducts() {
  let savedProducts;
  try {
    savedProducts = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not read saved products.", error);
  }
  if (savedProducts) {
    try {
      const parsedProducts = JSON.parse(savedProducts);
      if (Array.isArray(parsedProducts)) {
        const validProducts = parsedProducts.filter(isValidProduct);
        if (validProducts.length !== parsedProducts.length) {
          console.error("Invalid saved products were ignored.");
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(validProducts));
          } catch (error) {
            console.error("Could not save valid products.", error);
          }
        }
        return validProducts;
      } else {
        console.error("Saved product data is invalid.");
      }
    } catch (error) {
      console.error("Could not parse saved products.", error);
    }
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterProducts));
  } catch (error) {
    console.error("Could not initialize the saved product list.", error);
  }
  return starterProducts;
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
    stockPurchased(state, action) {
      action.payload.forEach((item) => {
        const product = state.find((product) => product.id === item.id);
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
        }
      });
    },
  },
});
export const {
  productAdded,
  productUpdated,
  productDeleted,
  stockPurchased,
} = productsSlice.actions;
export default productsSlice.reducer;
