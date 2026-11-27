import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Category from "./pages/Category.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Shoes from "./pages/Shoes.jsx";
import Auth from "./pages/Auth.jsx";
import Cart from "./pages/Cart.jsx";
import Profile from "./pages/Profile.jsx";
import ListProducts from "./Admin/ListProducts.jsx";

function App() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || [],
  );
  const handleAddToCart = (product) => {
    if (product.stock < 1) {
      return;
    }
    const productIndex = cartItems.findIndex((item) => item.id === product.id);
    const updatedItems = [...cartItems];
    if (productIndex !== -1) {
      updatedItems[productIndex] = {
        ...updatedItems[productIndex],
        quantity: updatedItems[productIndex].quantity + 1,
      };
    } else {
      updatedItems.push({ ...product, quantity: 1 });
    }
    setCartItems(updatedItems);
    localStorage.setItem("cartItems", JSON.stringify(updatedItems));
  };
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <BrowserRouter>
      <Navbar cartItems={cartItemCount} />
      <Routes>
        <Route
          path="/"
          element={<Home handleAddToCart={handleAddToCart} />}
        />
        <Route
          path="/shoes"
          element={<Shoes handleAddToCart={handleAddToCart} />}
        />
        <Route
          path="/categories/:category"
          element={<Category handleAddToCart={handleAddToCart} />}
        />
        <Route
          path="/details/:id"
          element={<ProductDetails handleAddToCart={handleAddToCart} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/Admin/ListProducts" element={<ListProducts />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
