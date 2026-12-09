import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { productAdded } from "../redux/productsSlice.js";

// Initial values
const initialValues = {
  name: "",
  brand: "",
  category: "",
  price: "",
  rating: "",
  stock: "",
  image: "",
  description: "",
};

// Validation
const validationSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  brand: Yup.string().trim().required("Brand is required"),
  category: Yup.string().trim().required("Category is required"),
  price: Yup.number()
    .typeError("Invalid price")
    .moreThan(0)
    .required("Required"),
  rating: Yup.number()
    .typeError("Invalid rating")
    .min(0)
    .max(5)
    .required("Required"),
  stock: Yup.number()
    .typeError("Invalid stock")
    .integer()
    .min(0)
    .required("Required"),
  image: Yup.string()
    .trim()
    .url("Invalid image URL")
    .matches(/^https?:\/\//i, "Use an HTTP or HTTPS URL")
    .required("Image is required"),
  description: Yup.string(),
});
function InputField({ label, name, type = "text", ...props }) {
  return (
    <Form.Group className="account-field">
      <Form.Label htmlFor={name}>{label}</Form.Label>
      <Form.Control id={name} name={name} type={type} {...props} />
      <Form.Control.Feedback type="invalid">
        {props.error}
      </Form.Control.Feedback>
    </Form.Group>
  );
}
function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = (values) => {
    dispatch(
      productAdded({
        ...values,
        price: Number(values.price),
        rating: Number(values.rating),
        stock: Number(values.stock),
      }),
    );
    toast.success("Product added successfully!");
    navigate("/Admin/ListProducts");
  };
  return (
    <main className="admin-page">
      <Container>
        <header className="account-page-heading admin-form-heading">
          <p className="section-eyebrow">Administration</p>
          <h1>Add Product</h1>
          <p className="product-listing-description">
            Enter the details for the new shoe.
          </p>
        </header>
        <section className="admin-form-panel">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}>
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => {
              return (
                <Form noValidate onSubmit={handleSubmit}>
                  <Row className="g-3">
                    {[
                      { name: "name", label: "Product Name" },
                      { name: "brand", label: "Brand" },
                      { name: "category", label: "Category" },
                      { name: "price", label: "Price (₹)", type: "number" },
                      { name: "rating", label: "Rating (0-5)", type: "number" },
                      { name: "stock", label: "Stock", type: "number" },
                      { name: "image", label: "Image URL", type: "url" },
                      {
                        name: "description",
                        label: "Description",
                        type: "textarea",
                      },
                    ].map((field) => (
                      <Col
                        md={
                          field.name === "image" || field.name === "description"
                            ? 12
                            : 6
                        }
                        key={field.name}>
                        <InputField
                          {...field}
                          value={values[field.name]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          isInvalid={
                            touched[field.name] && !!errors[field.name]
                          }
                          error={touched[field.name] && errors[field.name]}
                          as={
                            field.type === "textarea" ? "textarea" : undefined
                          }
                          rows={field.type === "textarea" ? 4 : undefined}
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                        />
                      </Col>
                    ))}
                  </Row>
                  <div className="admin-form-actions">
                    <Link
                      to="/Admin/ListProducts"
                      className="btn btn-outline-dark">
                      Cancel
                    </Link>
                    <Button type="submit">Save Product</Button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </section>
      </Container>
    </main>
  );
}
export default AddProduct;
