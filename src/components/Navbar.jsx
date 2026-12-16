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
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);
  const isAdmin = user?.role === "admin";
  const isSeller = user?.role === "seller";
  const isUser = user?.role === "user";
  const closeMenu = () => {
    setExpanded(false);
  };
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
            <Nav.Link
              as={Link}
              to="/"
              active={pathname === "/"}
              onClick={closeMenu}>
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/products"
              active={isProductsActive}
              onClick={closeMenu}>
              Products
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              active={pathname === "/about"}
              onClick={closeMenu}>
              About
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              active={pathname === "/contact"}
              onClick={closeMenu}>
              Contact
            </Nav.Link>
          </Nav>
          <Nav className="header-actions ms-lg-auto align-items-center">
            {!user ? (
              <Nav.Link
                as={Link}
                to="/login"
                title="Login"
                aria-label="Login"
                onClick={closeMenu}>
                <SlLogin size={22} />
              </Nav.Link>
            ) : (
              <Nav.Link
                as="button"
                type="button"
                className="header-icon-link theme-toggle"
                title="Logout"
                aria-label="Logout"
                onClick={handleLogout}>
                <SlLogout size={22} />
              </Nav.Link>
            )}
            <Nav.Link
              as="button"
              type="button"
              className="header-icon-link theme-toggle"
              onClick={handleTheme}
              aria-label="Toggle theme"
              title="Toggle theme">
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </Nav.Link>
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
                {(isAdmin || isSeller) && (
                  <NavDropdown.Item
                    as={Link}
                    to="/dashboard"
                    onClick={closeMenu}>
                    Dashboard
                  </NavDropdown.Item>
                )}
                {isUser && (
                  <NavDropdown.Item
                    as={Link}
                    to="/user/dashboard"
                    onClick={closeMenu}>
                    Dashboard
                  </NavDropdown.Item>
                )}
              </NavDropdown>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
export default Navbar;
