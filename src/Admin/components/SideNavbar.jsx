import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Package,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
function AdminSideNavBar() {
  const [isExpanded, setIsExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );
  const currentUser = useSelector((state) => state.user.currentUser);
  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 992px)");
    const syncSidebarWithViewport = (event) => {
      setIsExpanded(event.matches);
    };
    desktopViewport.addEventListener("change", syncSidebarWithViewport);
    return () =>
      desktopViewport.removeEventListener("change", syncSidebarWithViewport);
  }, []);
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/product/list", label: "Product list", icon: Package },
    { to: "/user/orders", label: "My Orders", icon: ShoppingBag },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/users", label: "Users", icon: UsersRound }]
      : []),
  ];
  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <Button
        type="button"
        variant="outline-secondary"
        className="admin-sidebar-toggle mb-3"
        aria-label={isExpanded ? "Collapse admin sidebar" : "Expand admin sidebar"}
        aria-expanded={isExpanded}
        aria-controls={
          isExpanded
            ? "admin-sidebar-navigation"
            : "admin-sidebar-icon-navigation"
        }
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setIsExpanded((expanded) => !expanded)}>
        {isExpanded ? (
          <ChevronLeft aria-hidden="true" size={18} />
        ) : (
          <ChevronRight aria-hidden="true" size={18} />
        )}
      </Button>
      <nav
        id={
          isExpanded
            ? "admin-sidebar-navigation"
            : "admin-sidebar-icon-navigation"
        }
        className={`nav flex-column gap-2${isExpanded ? "" : " admin-sidebar-icon-nav"}`}
        aria-label="Admin navigation"
        style={isExpanded ? { width: "min(13rem, 40vw)" } : undefined}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `${isExpanded ? "admin-sidebar-link" : "admin-sidebar-icon-link"} nav-link${isActive ? " active fw-semibold" : ""}`
            }
            aria-label={isExpanded ? undefined : label}
            title={isExpanded ? undefined : label}>
            <Icon aria-hidden="true" size={18} />
            {isExpanded && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
export { AdminSideNavBar };
