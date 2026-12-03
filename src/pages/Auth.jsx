import { useState } from "react";
import { Formik } from "formik";
import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";
import { loginSchema, registrationSchema } from "../validation/authSchema.js";

function Auth({ initialTab = "login" }) {
  const navigate = useNavigate();
  const { registerUser, loginUser } = useUser();
  const [isRegister, setIsRegister] = useState(initialTab === "register");
  const [error, setError] = useState("");
  const initialValues = {
    fullName: "",
    phone: "",
    address: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  };
  const handleSubmit = (values) => {
    setError("");
    const email = values.email.trim().toLowerCase();
    if (isRegister) {
      const success = registerUser(
        {
          fullName: values.fullName,
          phone: values.phone,
          address: values.address,
          email: email,
          role: values.role,
        },
        values.password,
      );
      if (!success) {
        setError("Email already exists.");
        return;
      }
      alert("Registration Successful!");
    } else {
      const success = loginUser(email, values.password);
      if (!success) {
        setError("Invalid email or password.");
        return;
      }
    }
    navigate("/profile");
  };
  const switchTab = (register, resetForm) => {
    setIsRegister(register);
    setError("");
    resetForm();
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
                  onClick={() => setIsRegister(false)}>
                  Login
                </button>
                <button
                  type="button"
                  className={isRegister ? "auth-tab active" : "auth-tab"}
                  onClick={() => setIsRegister(true)}>
                  Register
                </button>
              </nav>
              <Formik
                initialValues={initialValues}
                validationSchema={isRegister ? registrationSchema : loginSchema}
                onSubmit={handleSubmit}>
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  resetForm,
                }) => (
                  <Form
                    noValidate
                    onSubmit={handleSubmit}
                    onChange={() => setError("")}>
                    {error && <p className="text-danger">{error}</p>}
                    {isRegister && (
                      <>
                        <Form.Group className="account-field">
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control
                            name="fullName"
                            placeholder="Enter your full name"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.fullName && !!errors.fullName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.fullName}
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="account-field">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            placeholder="Enter phone number"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                          />
                        </Form.Group>
                        <Form.Group className="account-field">
                          <Form.Label>Address</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={2}
                            name="address"
                            placeholder="Enter your address"
                            value={values.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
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
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.email && !!errors.email}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="account-field">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.password && !!errors.password}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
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
                            value={values.confirmPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.confirmPassword &&
                              !!errors.confirmPassword
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.confirmPassword}
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="account-field">
                          <Form.Label>Account Type</Form.Label>
                          <Form.Check
                            type="radio"
                            label="User"
                            name="role"
                            value="user"
                            checked={values.role === "user"}
                            onChange={handleChange}
                          />
                          <Form.Check
                            type="radio"
                            label="Admin"
                            name="role"
                            value="admin"
                            checked={values.role === "admin"}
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
                    <p className="account-switch">
                      {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}
                      <button
                        type="button"
                        className="auth-switch-button"
                        onClick={() => switchTab(!isRegister, resetForm)}>
                        {isRegister ? "Login" : "Register"}
                      </button>
                    </p>
                  </Form>
                )}
              </Formik>
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Auth;
