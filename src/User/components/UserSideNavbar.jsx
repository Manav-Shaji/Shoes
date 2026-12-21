import { useEffect, useState } from "react";
import { Button, Nav } from "react-bootstrap";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  ShoppingBag,
} from "lucide-react";
import { NavLink } from "react-router-dom";
function UserSideNavbar() {
  const [isExpanded, setIsExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 992px)");
    const syncSidebarWithViewport = (event) => {
      setIsExpanded(event.matches);
    };
    desktopViewport.addEventListener("change", syncSidebarWithViewport);
    return () =>
      desktopViewport.removeEventListener("change", syncSidebarWithViewport);
  }, []);

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <Button
        type="button"
        variant="outline-secondary"
        className="admin-sidebar-toggle mb-3"
        aria-label={isExpanded ? "Collapse user sidebar" : "Expand user sidebar"}
        aria-expanded={isExpanded}
        aria-controls={
          isExpanded
            ? "user-sidebar-navigation"
            : "user-sidebar-icon-navigation"
        }
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setIsExpanded((expanded) => !expanded)}>
        {isExpanded ? (
          <ChevronLeft aria-hidden="true" size={18} />
        ) : (
          <ChevronRight aria-hidden="true" size={18} />
        )}
      </Button>
      <Nav
        as="nav"
        id={
          isExpanded
            ? "user-sidebar-navigation"
            : "user-sidebar-icon-navigation"
        }
        className={`flex-column gap-2${isExpanded ? "" : " admin-sidebar-icon-nav"}`}
        aria-label="User navigation"
        style={isExpanded ? { width: "min(13rem, 40vw)" } : undefined}>
        <Nav.Link
          as={NavLink}
          to="/user/dashboard"
          className={({ isActive }) =>
            `${isExpanded ? "admin-sidebar-link" : "admin-sidebar-icon-link"}${isActive ? " active fw-semibold" : ""}`
          }
          aria-label={isExpanded ? undefined : "My Dashboard"}
          title={isExpanded ? undefined : "My Dashboard"}>
          <LayoutDashboard aria-hidden="true" size={18} />
          {isExpanded && <span>My Dashboard</span>}
        </Nav.Link>
        <Nav.Link
          as={NavLink}
          to="/user/orders"
          className={({ isActive }) =>
            `${isExpanded ? "admin-sidebar-link" : "admin-sidebar-icon-link"}${isActive ? " active fw-semibold" : ""}`
          }
          aria-label={isExpanded ? undefined : "My Orders"}
          title={isExpanded ? undefined : "My Orders"}>
          <ShoppingBag aria-hidden="true" size={18} />
          {isExpanded && <span>My Orders</span>}
        </Nav.Link>
      </Nav>
    </aside>
  );
}
export default UserSideNavbar;
