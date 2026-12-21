import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
function PublicLayout({ cartItems = 0 }) {
  return (
    <div className="app-shell">
      <Navbar cartItems={cartItems} />
      <div id="main-content" className="app-content" tabIndex={-1}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
export default PublicLayout;
