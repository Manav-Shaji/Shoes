import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userLogin, userRegister } from "../redux/userSlice.js";
const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});
const registrationSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  phone: Yup.string(),
  address: Yup.string(),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});
const loginValues = {
  email: "",
  password: "",
};
const registrationValues = {
  fullName: "",
  phone: "",
  address: "",
  email: "",
  password: "",
  confirmPassword: "",
};
function Auth() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const navigate = useNavigate();
  const location = useLocation();
  const isRegisterPage = location.pathname === "/register";
  const handleRegister = (values, email) => {
    const alreadyRegistered = users.some((user) => user.email === email);
    if (alreadyRegistered) {
      toast.error("Email already exists.", { toastId: "email-exists" });
      return;
    }
    dispatch(
      userRegister({
        fullName: values.fullName,
        phone: values.phone,
        address: values.address,
        email,
        role: "user",
        status: "Active",
        password: values.password,
      }),
    );
    toast.success("Registration successful!", {
      toastId: "registration-success",
    });
    navigate("/login", { state: location.state });
  };

  const handleLogin = (values, email) => {
    const matchingUser = users.find(
      (user) => user.email === email && user.password === values.password,
    );
    if (!matchingUser) {
      toast.error("Invalid email or password.", {
        toastId: "invalid-login",
      });
      return;
    }
    if (matchingUser.status === "Inactive") {
      toast.error("This account is inactive. Contact an administrator.", {
        toastId: "inactive-user",
      });
      return;
    }
    dispatch(
      userLogin({
        id: matchingUser.id,
        fullName: matchingUser.fullName,
        phone: matchingUser.phone,
        address: matchingUser.address,
        email: matchingUser.email,
        role: matchingUser.role,
        status: matchingUser.status,
      }),
    );
    toast.success("Login successful!", { toastId: "login-success" });
    navigate(location.state?.from || "/");
  };

  const handleSubmit = (values) => {
    const email = values.email.trim().toLowerCase();
    if (isRegisterPage) {
      handleRegister(values, email);
      return;
    }
    handleLogin(values, email);
  };
  const switchPage = (page) => {
    navigate(page === "register" ? "/register" : "/login", {
      state: location.state,
    });
  };
  return (
    <main className="account-page auth-page">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={7} lg={5} xl={4}>
            <section className="account-panel">
              <p className="section-eyebrow">
                {isRegisterPage ? "Create an account" : "Welcome back"}
              </p>
              <h1 className="account-heading">
                {isRegisterPage ? "Register" : "Login"}
              </h1>
              <nav className="auth-tabs" aria-label="Account options">
                <button
                  type="button"
                  className={`auth-tab${isRegisterPage ? "" : " active"}`}
                  aria-current={isRegisterPage ? undefined : "page"}
                  onClick={() => switchPage("login")}>
                  Login
                </button>
                <button
                  type="button"
                  className={`auth-tab${isRegisterPage ? " active" : ""}`}
                  aria-current={isRegisterPage ? "page" : undefined}
                  onClick={() => switchPage("register")}>
                  Register
                </button>
              </nav>
              <Formik
                key={isRegisterPage ? "register" : "login"}
                initialValues={
                  isRegisterPage ? registrationValues : loginValues
                }
                validationSchema={
                  isRegisterPage ? registrationSchema : loginSchema
                }
                onSubmit={handleSubmit}>
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                }) => (
                  <Form noValidate onSubmit={handleSubmit}>
                    {isRegisterPage && (
                      <>
                        <Form.Group
                          className="account-field"
                          controlId="auth-full-name">
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control
                            name="fullName"
                            autoComplete="name"
                            required
                            placeholder="Enter your full name"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.fullName && !!errors.fullName
                            }
                            aria-describedby={
                              touched.fullName && errors.fullName
                                ? "auth-full-name-error"
                                : undefined
                            }
                          />
                          <Form.Control.Feedback
                            id="auth-full-name-error"
                            type="invalid">
                            {errors.fullName}
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group
                          className="account-field"
                          controlId="auth-phone">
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
                        <Form.Group
                          className="account-field"
                          controlId="auth-address">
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
                    <Form.Group
                      className="account-field"
                      controlId="auth-email">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        placeholder="Enter your email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.email && !!errors.email}
                        aria-describedby={
                          touched.email && errors.email
                            ? "auth-email-error"
                            : undefined
                        }
                      />
                      <Form.Control.Feedback
                        id="auth-email-error"
                        type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group
                      className="account-field"
                      controlId="auth-password">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        autoComplete={
                          isRegisterPage ? "new-password" : "current-password"
                        }
                        required
                        placeholder="Enter your password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.password && !!errors.password}
                        aria-describedby={
                          touched.password && errors.password
                            ? "auth-password-error"
                            : undefined
                        }
                      />
                      <Form.Control.Feedback
                        id="auth-password-error"
                        type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>
                    {isRegisterPage && (
                      <Form.Group
                        className="account-field"
                        controlId="auth-confirm-password">
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="confirmPassword"
                          autoComplete="new-password"
                          required
                          placeholder="Confirm your password"
                          value={values.confirmPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          isInvalid={
                            touched.confirmPassword &&
                            !!errors.confirmPassword
                          }
                          aria-describedby={
                            touched.confirmPassword && errors.confirmPassword
                              ? "auth-confirm-password-error"
                              : undefined
                          }
                        />
                        <Form.Control.Feedback
                          id="auth-confirm-password-error"
                          type="invalid">
                          {errors.confirmPassword}
                        </Form.Control.Feedback>
                      </Form.Group>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      className="account-submit">
                      {isRegisterPage ? "Register" : "Login"}
                    </Button>
                    <p className="account-switch">
                      {isRegisterPage
                        ? "Already have an account?"
                        : "Don't have an account?"}
                      <button
                        type="button"
                        className="auth-switch-button"
                        onClick={() =>
                          switchPage(isRegisterPage ? "login" : "register")
                        }>
                        {isRegisterPage ? "Login" : "Register"}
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
