import { Outlet } from "react-router-dom";
import AdminNavbar from "../Admin/components/Navbar.jsx";
import { AdminSideNavBar } from "../Admin/components/SideNavbar.jsx";

function AdminLayout({ cartItems }) {
  return (
    <div className="d-flex">
      <AdminSideNavBar />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <AdminNavbar cartItems={cartItems} />
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
