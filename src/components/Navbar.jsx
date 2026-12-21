import { useState } from "react";
import {
  Container,
  Nav,
  Navbar as BootstrapNavbar,
  NavDropdown,
} from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BsCart2 } from "react-icons/bs";
import { SlLogin, SlLogout } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";

function Navbar({ cartItems }) {
  const [expanded, setExpanded] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);

  const closeMenu = () => setExpanded(false);

  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.", {
      toastId: "logout-success",
    });
    closeMenu();
    navigate("/login");
  };

  const handleTheme = () => {
    dispatch(toggleTheme());
    closeMenu();
  };

  const isProductsActive =
    pathname.startsWith("/products") ||
    pathname.startsWith("/categories/") ||
    pathname.startsWith("/details/");

  const navLinks = [
    { to: "/", label: "Home", active: pathname === "/" },
    { to: "/products", label: "Shoes", active: isProductsActive },
    { to: "/about", label: "About", active: pathname === "/about" },
    { to: "/contact", label: "Contact", active: pathname === "/contact" },
  ];

  const isStaffUser = user?.role === "admin" || user?.role === "seller";
  const dashboardPath = isStaffUser ? "/dashboard" : "/user/dashboard";

  return (
    <BootstrapNavbar
      expand="lg"
      className="custom-navbar"
      expanded={expanded}
      onToggle={setExpanded}>
      <Container>
        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="brand-name"
          onClick={closeMenu}>
          <span className="brand-mark">U</span>
          URBAN STEP
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="navbar-menu" />

        <BootstrapNavbar.Collapse id="navbar-menu">
          <Nav className="site-nav me-auto">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.to}
                as={Link}
                to={link.to}
                active={link.active}
                aria-current={link.active ? "page" : undefined}
                onClick={closeMenu}>
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <Nav className="header-actions ms-lg-auto align-items-center">
            {/* Login / Logout */}
            {user ? (
              <Nav.Link
                as="button"
                type="button"
                className="header-icon-link theme-toggle"
                title="Logout"
                aria-label="Logout"
                onClick={handleLogout}>
                <SlLogout size={22} />
              </Nav.Link>
            ) : (
              <Nav.Link
                as={Link}
                to="/login"
                title="Login"
                aria-label="Login"
                onClick={closeMenu}>
                <SlLogin size={22} />
              </Nav.Link>
            )}

            {/* Theme Toggle */}
            <Nav.Link
              as="button"
              type="button"
              className="header-icon-link theme-toggle"
              onClick={handleTheme}
              title={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }>
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </Nav.Link>

            {/* Shopping Cart */}
            <Nav.Link
              as={Link}
              to="/cart"
              className="cart-link"
              title="Shopping Cart"
              aria-label={`Shopping cart with ${cartItems} items`}
              onClick={closeMenu}>
              <BsCart2 size={22} />
              {cartItems > 0 && <span className="cart-count">{cartItems}</span>}
            </Nav.Link>

            {/* Profile */}
            {user && (
              <NavDropdown
                className="profile-dropdown"
                id="profile-dropdown"
                align="end"
                title={
                  user.fullName?.trim() ? (
                    <span className="profile-initial">
                      {user.fullName.trim().charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <CgProfile size={22} />
                  )
                }>
                <NavDropdown.Item as={Link} to="/profile" onClick={closeMenu}>
                  My Profile
                </NavDropdown.Item>

                <NavDropdown.Item
                  as={Link}
                  to={dashboardPath}
                  onClick={closeMenu}>
                  Dashboard
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
