import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userLogin, userRegister } from "../redux/userSlice.js";
import AuthField from "./AuthField.jsx";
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

function getLoginDestination(role, from) {
  const isStaff = role === "admin" || role === "seller";
  const fromPath = typeof from === "string" ? from : from?.pathname;

  if (isStaff && (!fromPath || fromPath === "/user/dashboard")) {
    return "/dashboard";
  }

  return from || (isStaff ? "/dashboard" : "/user/dashboard");
}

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
    navigate(getLoginDestination(matchingUser.role, location.state?.from));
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
                        <AuthField
                          id="auth-full-name"
                          label="Full Name"
                          name="fullName"
                          autoComplete="name"
                          required
                          placeholder="Enter your full name"
                          value={values.fullName}
                          error={errors.fullName}
                          touched={touched.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        <AuthField
                          id="auth-phone"
                          label="Phone Number"
                          name="phone"
                          type="tel"
                          placeholder="Enter phone number"
                          value={values.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        <AuthField
                          id="auth-address"
                          label="Address"
                          name="address"
                          as="textarea"
                          rows={2}
                          placeholder="Enter your address"
                          value={values.address}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                      </>
                    )}
                    <AuthField
                      id="auth-email"
                      label="Email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="Enter your email"
                      value={values.email}
                      error={errors.email}
                      touched={touched.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <AuthField
                      id="auth-password"
                      label="Password"
                      name="password"
                      type="password"
                      autoComplete={
                        isRegisterPage ? "new-password" : "current-password"
                      }
                      required
                      placeholder="Enter your password"
                      value={values.password}
                      error={errors.password}
                      touched={touched.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {isRegisterPage && (
                      <AuthField
                        id="auth-confirm-password"
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        placeholder="Confirm your password"
                        value={values.confirmPassword}
                        error={errors.confirmPassword}
                        touched={touched.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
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
