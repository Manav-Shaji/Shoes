import { createSlice } from "@reduxjs/toolkit";
const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("cartItems");
    if (!savedCart) {
      return [];
    }
    const parsedCart = JSON.parse(savedCart);
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Could not parse saved cart items.", error);
    return [];
  }
};
const cartSlice = createSlice({
  name: "cart",
  initialState: loadCart(),
  reducers: {
    cartItemAdded: (state, action) => {
      const product = action.payload;
      const existingItem = state.find((item) => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...product,
          quantity: 1,
        });
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    removeCartItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    clearCart: () => {
      return [];
    },
  },
});
export const {
  cartItemAdded,
  increaseQuantity,
  decreaseQuantity,
  removeCartItem,
  clearCart,
} = cartSlice.actions;
export const addToCart = (product) => (dispatch, getState) => {
  const cart = getState().cart;
  if (product.stock < 1) {
    return false;
  }
  const existingItem = cart.find((item) => item.id === product.id);
  if (existingItem && existingItem.quantity >= product.stock) {
    return false;
  }
  dispatch(cartItemAdded(product));
  return true;
};
export const increaseCartItemQuantity = (productId) => (dispatch, getState) => {
  const { cart, products } = getState();
  const cartItem = cart.find((item) => item.id === productId);
  const product = products.find((item) => item.id === productId);
  if (!cartItem || !product || cartItem.quantity >= product.stock) {
    return false;
  }
  dispatch(increaseQuantity(productId));
  return true;
};
export default cartSlice.reducer;
