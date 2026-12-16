import { Container } from "react-bootstrap";
import { Link, matchPath, useLocation } from "react-router-dom";
function Footer() {
  const { pathname } = useLocation();
  const isRouteActive = (path) => matchPath(path, pathname) !== null;
  const isHomeActive = isRouteActive("/");
  const isProductsActive =
    isRouteActive("/products") ||
    isRouteActive("/categories/:category") ||
    isRouteActive("/details/:id");
  const isAboutActive = isRouteActive("/about");
  const isContactActive = isRouteActive("/contact");
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <Link to="/" className="footer-brand">
            URBAN STEP
          </Link>
          <nav aria-label="Footer navigation">
            <ul className="footer-links">
              <li>
                <Link to="/" aria-current={isHomeActive ? "page" : undefined}>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  aria-current={isProductsActive ? "page" : undefined}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" aria-current={isAboutActive ? "page" : undefined}>
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  aria-current={isContactActive ? "page" : undefined}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Urban Step. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
export default Footer;
