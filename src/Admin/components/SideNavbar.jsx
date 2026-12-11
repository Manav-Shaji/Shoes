import { useState } from "react";
import { Button, Collapse } from "react-bootstrap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function AdminSideNavBar() {
  const [isExpanded, setIsExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/product/list", label: "Product list" },
    { to: "/product/add", label: "Add product" },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/users", label: "Users" }]
      : []),
  ];

  return (
    <aside className="border-end flex-shrink-0 p-3">
      <Button
        type="button"
        variant="outline-secondary"
        className="mb-3"
        aria-label={isExpanded ? "Collapse admin sidebar" : "Expand admin sidebar"}
        aria-expanded={isExpanded}
        aria-controls="admin-sidebar-navigation"
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={() => setIsExpanded((expanded) => !expanded)}>
        {isExpanded ? (
          <ChevronLeft aria-hidden="true" size={18} />
        ) : (
          <ChevronRight aria-hidden="true" size={18} />
        )}
      </Button>
      <Collapse in={isExpanded} dimension="width">
        <div
          id="admin-sidebar-navigation"
          style={{ width: "min(13rem, 40vw)" }}>
          <nav className="nav flex-column gap-2" aria-label="Admin navigation">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active fw-semibold" : ""}`
                }>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </Collapse>
    </aside>
  );
}

export { AdminSideNavBar };