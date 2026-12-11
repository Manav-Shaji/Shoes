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
  const canManageProducts = isAdmin || user?.role === "seller";
  const userName = user?.fullName?.trim() || "";
  const userInitial = userName.charAt(0).toUpperCase();
  const closeMenu = () => setExpanded(false);
  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.", { toastId: "logout-success" });
    closeMenu();
    navigate("/login");
  };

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
              to="/shoes"
              active={
                pathname.startsWith("/shoes") ||
                pathname.startsWith("/categories/") ||
                pathname.startsWith("/details/")
              }
              onClick={closeMenu}>
              Shoes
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
            {!user && (
              <Nav.Link
                as={Link}
                to="/login"
                title="Login"
                aria-label="Login"
                onClick={closeMenu}>
                <SlLogin size={22} />
              </Nav.Link>
            )}
            {user && (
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
              onClick={() => {
                dispatch(toggleTheme());
                closeMenu();
              }}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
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
                title={
                  userInitial ? (
                    <span className="profile-initial">{userInitial}</span>
                  ) : (
                    <CgProfile size={22} />
                  )
                }
                id="profile-dropdown"
                align="end">
                <NavDropdown.Item as={Link} to="/profile" onClick={closeMenu}>
                  My Profile
                </NavDropdown.Item>
                {canManageProducts && (
                  <>
                    <NavDropdown.Item
                      as={Link}
                      to="/product/list"
                      onClick={closeMenu}>
                      Product List
                    </NavDropdown.Item>
                    <NavDropdown.Item
                      as={Link}
                      to="/product/add"
                      onClick={closeMenu}>
                      Add Product
                    </NavDropdown.Item>
                  </>
                )}
                {isAdmin && (
                  <>
                    <NavDropdown.Item
                      as={Link}
                      to="/admin/users"
                      onClick={closeMenu}>
                      User List
                    </NavDropdown.Item>
                  </>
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
