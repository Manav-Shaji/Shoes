import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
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
import AddProduct from "./Admin/AddProduct.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

const CART_STORAGE_KEY = "cartItems";

function App() {
  const [cartItems, setCartItems] = useState(
    () => JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [],
  );
  const productList = useSelector((state) => state.products);

  // Keep the saved cart in sync whenever the cart changes.
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product) => {
    if (product.stock < 1) {
      toast.error(`${product.name} is out of stock`, {
        toastId: `out-of-stock-${product.id}`,
      });
      return;
    }
    setCartItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      const updated = exists
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...prev, { ...product, quantity: 1 }];
      return updated;
    });
    toast.success(`${product.name} added to cart`, {
      toastId: `added-to-cart-${product.id}`,
    });
  };
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app-shell">
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            draggable
          />
          <Navbar cartItems={cartItemCount} />
          <div className="app-content">
            <Routes>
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
              <Route
                path="/Admin/ListProducts"
                element={<ListProducts products={productList} />}
              />
              <Route
                path="/Admin/AddProduct"
                element={<AddProduct />}
              />
            </Routes>
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
