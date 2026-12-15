import { LayoutDashboard, ShoppingBag } from "lucide-react";
import { NavLink } from "react-router-dom";
function UserSideNavbar() {
  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav
        className="nav flex-column gap-2"
        style={{ width: "min(13rem, 40vw)" }}
        aria-label="User navigation">
        <NavLink
          to="/user/dashboard"
          className={({ isActive }) =>
            `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
          }>
          <LayoutDashboard aria-hidden="true" size={18} />
          <span>My Dashboard</span>
        </NavLink>
        <NavLink
          to="/user/orders"
          className={({ isActive }) =>
            `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
          }>
          <ShoppingBag aria-hidden="true" size={18} />
          <span>My Orders</span>
        </NavLink>
      </nav>
    </aside>
  );
}
export default UserSideNavbar;
