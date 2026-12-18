import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearCart } from "../redux/cartSlice.js";
import { orderPlaced } from "../redux/ordersSlice.js";
import { stockPurchased } from "../redux/productsSlice.js";

const checkoutSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  phone: Yup.string()
    .trim()
    .matches(/^(?=.*\d)[0-9+\s-]{7,15}$/, "Enter a valid phone number")
    .required("Phone number is required"),
  address: Yup.string().trim().required("Street address is required"),
  city: Yup.string().trim().required("City is required"),
  state: Yup.string().trim().required("State or province is required"),
  postalCode: Yup.string()
    .trim()
    .matches(
      /^[A-Za-z0-9][A-Za-z0-9 -]{3,9}$/,
      "Enter a valid ZIP or postal code",
    )
    .required("ZIP or postal code is required"),
  paymentMethod: Yup.string().required("Select a payment method"),
});
function Checkout({ cartItems }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.currentUser);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const grandTotal = cartItems.reduce((total, item) => {
    const product = products.find((product) => product.id === item.id);
    return total + (product ? product.price : item.price) * item.quantity;
  }, 0);
  const handleSubmit = (values) => {
    const unavailableItem = cartItems.find((item) => {
      const product = products.find((product) => product.id === item.id);
      return !product || item.quantity > product.stock;
    });
    if (unavailableItem) {
      toast.error("Not enough stock for " + unavailableItem.name);
      return;
    }
    const items = cartItems.map((item) => {
      const product = products.find((product) => product.id === item.id);
      return {
        id: product.id,
        name: product.name,
        brand: product.brand,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
      };
    });
    const order = {
      id: "ORD-" + new Date().getTime(),
      userEmail: user.email,
      date: new Date().toISOString(),
      items,
      totalItems,
      totalAmount: grandTotal,
      shippingDetails: {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        postalCode: values.postalCode.trim(),
      },
      paymentMethod: values.paymentMethod,
    };
    dispatch(stockPurchased(items));
    dispatch(orderPlaced(order));
    dispatch(clearCart());
    toast.success("Order placed successfully");
    navigate("/user/orders");
  };
  if (cartItems.length === 0) {
    return (
      <main className="account-page">
        <Container>
          <div className="cart-panel cart-empty-state" role="status">
            <h1>Your cart is empty</h1>
            <p>Add a product before checking out.</p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </Container>
      </main>
    );
  }
  return (
    <main className="account-page checkout-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">Almost there</p>
          <h1>Checkout</h1>
        </header>
        <Formik
          initialValues={{
            fullName: user.fullName || "",
            phone: user.phone || "",
            address: user.address || "",
            city: "",
            state: "",
            postalCode: "",
            paymentMethod: "Cash on Delivery",
          }}
          validationSchema={checkoutSchema}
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
              <Row className="g-4">
                <Col lg={7}>
                  <section className="checkout-panel">
                    <h2>Delivery details</h2>
                    <Form.Group
                      className="checkout-field"
                      controlId="checkout-full-name">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        name="fullName"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.fullName && Boolean(errors.fullName)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.fullName}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group
                      className="checkout-field"
                      controlId="checkout-phone">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.phone && Boolean(errors.phone)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.phone}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group
                      className="checkout-field"
                      controlId="checkout-address">
                      <Form.Label>Street Address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="address"
                        autoComplete="street-address"
                        value={values.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.address && Boolean(errors.address)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.address}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group
                          className="checkout-field"
                          controlId="checkout-city">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            name="city"
                            autoComplete="address-level2"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.city && Boolean(errors.city)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.city}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group
                          className="checkout-field"
                          controlId="checkout-state">
                          <Form.Label>State / Province</Form.Label>
                          <Form.Control
                            name="state"
                            autoComplete="address-level1"
                            value={values.state}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.state && Boolean(errors.state)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.state}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group
                          className="checkout-field"
                          controlId="checkout-postal-code">
                          <Form.Label>ZIP / Postal Code</Form.Label>
                          <Form.Control
                            name="postalCode"
                            autoComplete="postal-code"
                            value={values.postalCode}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.postalCode &&
                              Boolean(errors.postalCode)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.postalCode}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>
                    <fieldset className="checkout-payment">
                      <legend>Payment method</legend>
                      {["Cash on Delivery", "Card on Delivery"].map(
                        (method) => (
                          <Form.Check
                            key={method}
                            className="checkout-payment-option"
                            type="radio"
                            id={`checkout-${method.toLowerCase().replaceAll(" ", "-")}`}
                            name="paymentMethod"
                            label={method}
                            value={method}
                            checked={values.paymentMethod === method}
                            onChange={handleChange}
                          />
                        ),
                      )}
                    </fieldset>
                  </section>
                </Col>
                <Col lg={5}>
                  <aside className="checkout-panel checkout-summary">
                    <h2>Order summary</h2>
                    <div className="checkout-summary-items">
                      {cartItems.map((item) => {
                        const product = products.find(
                          (product) => product.id === item.id,
                        );
                        const currentItem = product || item;
                        return (
                          <div className="checkout-summary-item" key={item.id}>
                            <img
                              src={currentItem.image}
                              alt={currentItem.name}
                              className="checkout-summary-image"
                            />
                            <div className="checkout-summary-details">
                              <strong>{currentItem.name}</strong>
                              <span>
                                {item.quantity} × ₹
                                {currentItem.price.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <strong>
                              ₹
                              {(
                                currentItem.price * item.quantity
                              ).toLocaleString("en-IN")}
                            </strong>
                          </div>
                        );
                      })}
                    </div>
                    <div className="checkout-summary-line">
                      <span>Items</span>
                      <strong>{totalItems}</strong>
                    </div>
                    <div className="checkout-summary-line checkout-summary-total">
                      <span>Total</span>
                      <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
                    </div>
                    <Button type="submit" className="checkout-place-order">
                      Place Order
                    </Button>
                  </aside>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </Container>
    </main>
  );
}

export default Checkout;
