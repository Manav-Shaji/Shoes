import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function PublicLayout({ cartItems = 0 }) {
  return (
    <div className="app-shell">
      <Navbar cartItems={cartItems} />
      <div className="app-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default PublicLayout;
