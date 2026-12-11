import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import PublicLayout from "./Layouts/PublicLayout.jsx";
import AdminLayout from "./Layouts/AdminLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Category from "./pages/Category.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Shoes from "./pages/Shoes.jsx";
import Auth from "./pages/Auth.jsx";
import Cart from "./pages/Cart.jsx";
import Profile from "./pages/Profile.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import ListProducts from "./Admin/ListProducts.jsx";
import AddProduct from "./Admin/AddProduct.jsx";
import EditProduct from "./Admin/EditProduct.jsx";
import ListUsers from "./Admin/ListUsers.jsx";
import Dashboard from "./Admin/components/Dashboard.jsx";
import Protect from "./utils/Protect.jsx";
const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.log("Error loading cart:", error);
    return [];
  }
};
function App() {
  const productList = useSelector((state) => state.products);
  const users = useSelector((state) => state.user.users);
  const [cartItems, setCartItems] = useState(loadCart);
  const handleAddToCart = (product) => {
    if (product.stock < 1) {
      toast.error("Product is out of stock");
      return;
    }
    const existingItem = cartItems.find((item) => item.id === product.id);
    let updatedCart;
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error("Maximum stock limit reached");
        return;
      }
      updatedCart = cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [...cartItems, { ...product, quantity: 1 }];
    }
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    toast.success("Product added to cart");
  };
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route element={<PublicLayout cartItems={cartItemCount} />}>
          <Route
            path="/"
            element={
              <Home
                products={productList}
                handleAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/shoes"
            element={
              <Shoes
                products={productList}
                handleAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/categories/:category"
            element={
              <Category
                products={productList}
                handleAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/details/:id"
            element={
              <ProductDetails
                products={productList}
                handleAddToCart={handleAddToCart}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>
        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<AdminLayout cartItems={cartItemCount} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/product"
              element={<Navigate to="/product/list" replace />}
            />
            <Route
              path="/product/list"
              element={<ListProducts products={productList} />}
            />
            <Route path="/product/add" element={<AddProduct />} />
            <Route
              path="/product/edit/:id"
              element={<EditProduct products={productList} />}
            />
          </Route>
        </Route>
        <Route element={<Protect allowedRoles={["admin"]} />}>
          <Route element={<AdminLayout cartItems={cartItemCount} />}>
            <Route
              path="/admin"
              element={<Navigate to="/dashboard" replace />}
            />
            <Route
              path="/admin/users"
              element={<ListUsers users={users} />}
            />
            <Route
              path="/product/users"
              element={<Navigate to="/admin/users" replace />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
