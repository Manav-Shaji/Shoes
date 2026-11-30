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
import { UserContext } from "./context/UserContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

function App() {
  const [cartItems, setCartItems] = useState(
    () => JSON.parse(localStorage.getItem("cartItems")) || [],
  );
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const handleAddToCart = (product) => {
    if (product.stock < 1) return;
    setCartItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      const updated = exists
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...prev, { ...product, quantity: 1 }];
      localStorage.setItem("cartItems", JSON.stringify(updated));
      return updated;
    });
  };
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const registerUser = (profile, password) => {
    const email = profile.email.trim().toLowerCase();
    if (accounts.some((acc) => acc.profile.email === email)) return false;
    const newProfile = { ...profile, email };
    setAccounts((prev) => [...prev, { profile: newProfile, password }]);
    setUser(newProfile);
    return true;
  };
  const loginUser = (email, password) => {
    const account = accounts.find(
      (acc) =>
        acc.profile.email === email.trim().toLowerCase() &&
        acc.password === password,
    );
    if (!account) return false;
    setUser(account.profile);
    return true;
  };
  const logoutUser = () => setUser(null);
  return (
    <ThemeProvider>
      <UserContext.Provider
        value={{ user, registerUser, loginUser, logoutUser }}>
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
            <Route
              path="/login"
              element={<Auth key="login" initialTab="login" />}
            />
            <Route
              path="/register"
              element={<Auth key="register" initialTab="register" />}
            />
            <Route path="/Admin/ListProducts" element={<ListProducts />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </UserContext.Provider>
    </ThemeProvider>
  );
}
export default App;
