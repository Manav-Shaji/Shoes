import { LayoutDashboard, ShoppingBag } from "lucide-react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
function UserSideNavbar() {
  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <Nav
        as="nav"
        className="flex-column gap-2"
        style={{ width: "min(13rem, 40vw)" }}
        aria-label="User navigation">
        <Nav.Link
          as={NavLink}
          to="/user/dashboard"
          className={({ isActive }) =>
            `admin-sidebar-link${isActive ? " active fw-semibold" : ""}`
          }>
          <LayoutDashboard aria-hidden="true" size={18} />
          <span>My Dashboard</span>
        </Nav.Link>
        <Nav.Link
          as={NavLink}
          to="/user/orders"
          className={({ isActive }) =>
            `admin-sidebar-link${isActive ? " active fw-semibold" : ""}`
          }>
          <ShoppingBag aria-hidden="true" size={18} />
          <span>My Orders</span>
        </Nav.Link>
      </Nav>
    </aside>
  );
}
export default UserSideNavbar;
