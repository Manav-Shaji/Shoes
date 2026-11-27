import { useState } from "react";
import {
  Container,
  Nav,
  Navbar as BootstrapNavbar,
  NavDropdown,
} from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { BsCart2 } from "react-icons/bs";
import { SlLogin } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";

function Navbar({ cartItems }) {
  const [expanded, setExpanded] = useState(false);
  const { pathname } = useLocation();

  return (
    <BootstrapNavbar
      expand="lg"
      className="custom-navbar"
      expanded={expanded}
      onToggle={setExpanded}>
      <Container>
        {/* Store Logo */}
        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="brand-name"
          onClick={() => setExpanded(false)}>
          <span className="brand-mark">S</span>
          <span>SHOE STORE</span>
        </BootstrapNavbar.Brand>
        {/* Mobile Menu Button */}
        <BootstrapNavbar.Toggle aria-controls="navbar-menu" />
        <BootstrapNavbar.Collapse id="navbar-menu">
          {/* Main Navigation */}
          <Nav className="site-nav me-auto">
            <Nav.Link
              as={Link}
              to="/"
              active={pathname === "/"}
              onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/shoes"
              active={
                pathname === "/shoes" ||
                pathname.startsWith("/categories/") ||
                pathname.startsWith("/details/")
              }
              onClick={() => setExpanded(false)}>
              Shoes
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/about"
              active={pathname === "/about"}
              onClick={() => setExpanded(false)}>
              About
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact"
              active={pathname === "/contact"}
              onClick={() => setExpanded(false)}>
              Contact
            </Nav.Link>
          </Nav>

          {/* Header Icons */}
          <Nav className="header-actions ms-lg-auto align-items-center">
            {/* Login */}
            <Nav.Link
              as={Link}
              to="/login"
              title="Login"
              aria-label="Login"
              active={pathname === "/login"}
              onClick={() => setExpanded(false)}>
              <SlLogin size={22} />
            </Nav.Link>

            {/* Shopping Cart */}
            <Nav.Link
              as={Link}
              to="/cart"
              className="cart-link"
              title="Shopping Cart"
              aria-label={`Shopping cart with ${cartItems} items`}
              active={pathname === "/cart"}
              onClick={() => setExpanded(false)}>
              <BsCart2 size={22} />

              {cartItems > 0 && <span className="cart-count">{cartItems}</span>}
            </Nav.Link>

            {/* Profile Dropdown */}
            <NavDropdown
              title={<CgProfile size={22} />}
              id="profile-dropdown"
              align="end">
              <NavDropdown.Item
                as={Link}
                to="/profile"
                active={pathname === "/profile"}>
                My Profile
              </NavDropdown.Item>

              <NavDropdown.Item
                as={Link}
                to="/Admin/ListProducts"
                active={pathname === "/Admin/ListProducts"}>
                Admin Panel
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
