import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { addToCart } from "./redux/cartSlice.js";
import PublicLayout from "./Layouts/PublicLayout.jsx";
import AdminLayout from "./Layouts/AdminLayout.jsx";
import UserLayout from "./Layouts/UserLayout.jsx";
import Protect from "./utils/Protect.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Category from "./pages/Category.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Products from "./pages/Products.jsx";
import Auth from "./pages/Auth.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Profile from "./pages/Profile.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import ListProducts from "./Admin/ListProducts.jsx";
import AddProduct from "./Admin/AddProduct.jsx";
import EditProduct from "./Admin/EditProduct.jsx";
import ListUsers from "./Admin/ListUsers.jsx";
import Dashboard from "./Admin/components/Dashboard.jsx";
import UserDashboard from "./User/UserDashboard.jsx";
import UserOrders from "./User/UserOrders.jsx";

function RouteEffects() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) {
      return;
    }
    previousPath.current = pathname;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

function App() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const users = useSelector((state) => state.user.users);
  const cartItems = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.mode);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const handleAddToCart = (product) => {
    const result = dispatch(addToCart(product));
    if (!result) {
      toast.error(
        product.stock < 1
          ? "Product is out of stock"
          : "Maximum stock limit reached",
      );
      return;
    }
    toast.success("Product added to cart");
  };
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <RouteEffects />
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        limit={3}
        closeOnClick
        newestOnTop
        pauseOnFocusLoss
        pauseOnHover
        draggable
        theme={theme === "dark" ? "dark" : "light"}
      />
      <Routes>
        <Route element={<PublicLayout cartItems={cartCount} />}>
          <Route
            path="/"
            element={
              <Home products={products} handleAddToCart={handleAddToCart} />
            }
          />
          <Route
            path="/products"
            element={
              <Products products={products} handleAddToCart={handleAddToCart} />
            }
          />
          <Route
            path="/categories/:category"
            element={
              <Category products={products} handleAddToCart={handleAddToCart} />
            }
          />
          <Route
            path="/details/:id"
            element={
              <ProductDetails
                products={products}
                handleAddToCart={handleAddToCart}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} />} />
          <Route
            element={
              <Protect allowedRoles={["user", "seller", "admin"]} />
            }>
            <Route
              path="/checkout"
              element={<Checkout cartItems={cartItems} />}
            />
            <Route
              path="/order-success/:orderId"
              element={<OrderSuccess />}
            />
          </Route>
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>

        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<AdminLayout cartItems={cartCount} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/product"
              element={<Navigate to="/product/list" replace />}
            />
            <Route
              path="/product/list"
              element={<ListProducts products={products} />}
            />
            <Route path="/product/add" element={<AddProduct />} />
            <Route
              path="/product/edit/:id"
              element={<EditProduct products={products} />}
            />
          </Route>
        </Route>
        <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
          <Route element={<UserLayout cartItems={cartCount} />}>
            <Route
              path="/user"
              element={<Navigate to="/user/dashboard" replace />}
            />
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/user/orders" element={<UserOrders />} />
          </Route>
        </Route>
        <Route element={<Protect allowedRoles={["admin"]} />}>
          <Route element={<AdminLayout cartItems={cartCount} />}>
            <Route
              path="/admin"
              element={<Navigate to="/dashboard" replace />}
            />
            <Route path="/admin/users" element={<ListUsers users={users} />} />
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
