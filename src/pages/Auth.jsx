import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

function Auth() {
  const { pathname } = useLocation();
  const isRegistering = pathname === "/register";
  return (
    <main className="account-page auth-page">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={7} lg={5} xl={4}>
            <section className="account-panel">
              <p className="section-eyebrow">
                {isRegistering ? "Create an account" : "Welcome back"}
              </p>
              <h1 className="account-heading">
                {isRegistering ? "Register" : "Login"}
              </h1>
              <nav className="auth-tabs">
                <Link
                  to="/login"
                  className={!isRegistering ? "auth-tab active" : "auth-tab"}>
                  Login
                </Link>
                <Link
                  to="/register"
                  className={isRegistering ? "auth-tab active" : "auth-tab"}>
                  Register
                </Link>
              </nav>
              <Form>
                {isRegistering && (
                  <Form.Group className="account-field">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter your full name"
                    />
                  </Form.Group>
                )}
                <Form.Group className="account-field">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>
                <Form.Group className="account-field">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                  />
                </Form.Group>
                {isRegistering && (
                  <Form.Group className="account-field">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Confirm your password"
                    />
                  </Form.Group>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  className="account-submit">
                  {isRegistering ? "Register" : "Login"}
                </Button>
              </Form>
              <p className="account-switch">
                {isRegistering
                  ? "Already have an account?"
                  : "Don't have an account?"}{" "}
                <Link to={isRegistering ? "/login" : "/register"}>
                  {isRegistering ? "Login" : "Register"}
                </Link>
              </p>
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Auth;
