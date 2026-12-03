import { useState } from "react";
import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";

function Auth({ initialTab = "login" }) {
  const navigate = useNavigate();
  const { registerUser, loginUser } = useUser();
  const [isRegister, setIsRegister] = useState(initialTab === "register");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [validated, setValidated] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const validateLogin = () => {
    if (!formData.email.trim() || !formData.password) {
      setError("Please fill in all required fields.");
      return false;
    }
    return true;
  };
  const validateForm = () => {
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password
    ) {
      setError("Please fill in all required fields.");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    return true;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setValidated(true);
    if (!isRegister) {
      if (!validateLogin()) return;
      const success = loginUser(formData.email, formData.password);
      if (!success) {
        setError("Invalid email or password.");
        return;
      }
      navigate("/profile");
      return;
    }
    if (!validateForm()) return;
    const success = registerUser(
      {
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        email: formData.email,
        role: formData.role,
      },
      formData.password,
    );
    if (!success) {
      setError("Email already exists.");
      return;
    }
    alert("Registration Successful!");
    navigate("/profile");
  };
  return (
    <main className="account-page auth-page">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={7} lg={5} xl={4}>
            <section className="account-panel">
              <p className="section-eyebrow">
                {isRegister ? "Create an account" : "Welcome back"}
              </p>
              <h1 className="account-heading">
                {isRegister ? "Register" : "Login"}
              </h1>
              <nav className="auth-tabs">
                <button
                  type="button"
                  className={!isRegister ? "auth-tab active" : "auth-tab"}
                  onClick={() => {
                    setIsRegister(false);
                    setError("");
                    setValidated(false);
                  }}>
                  Login
                </button>
                <button
                  type="button"
                  className={isRegister ? "auth-tab active" : "auth-tab"}
                  onClick={() => {
                    setIsRegister(true);
                    setError("");
                    setValidated(false);
                  }}>
                  Register
                </button>
              </nav>
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                {error && <p className="text-danger">{error}</p>}
                {isRegister && (
                  <>
                    <Form.Group className="account-field">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        isInvalid={validated && !formData.fullName.trim()}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your full name.
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="account-field">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </Form.Group>
                    <Form.Group className="account-field">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        name="address"
                        placeholder="Enter your address"
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </>
                )}
                <Form.Group className="account-field">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    isInvalid={validated && !formData.email.trim()}
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter a valid email address.
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="account-field">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    isInvalid={validated && !formData.password}
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter your password.
                  </Form.Control.Feedback>
                </Form.Group>
                {isRegister && (
                  <>
                    <Form.Group className="account-field">
                      <Form.Label>Confirm Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        isInvalid={
                          validated &&
                          formData.password !== formData.confirmPassword
                        }
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Passwords do not match.
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="account-field">
                      <Form.Label>Account Type</Form.Label>
                      <Form.Check
                        type="radio"
                        label="User"
                        name="role"
                        value="user"
                        checked={formData.role === "user"}
                        onChange={handleChange}
                      />
                      <Form.Check
                        type="radio"
                        label="Admin"
                        name="role"
                        value="admin"
                        checked={formData.role === "admin"}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  className="account-submit">
                  {isRegister ? "Register" : "Login"}
                </Button>
              </Form>
              <p className="account-switch">
                {isRegister
                  ? "Already have an account?"
                  : "Don't have an account?"}
                <button
                  type="button"
                  className="auth-switch-button"
                  onClick={() => {
                    setIsRegister(!isRegister);
                    setError("");
                    setValidated(false);
                  }}>
                  {isRegister ? "Login" : "Register"}
                </button>
              </p>
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Auth;
