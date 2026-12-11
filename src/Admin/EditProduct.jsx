import { Formik } from "formik";
import * as Yup from "yup";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { productUpdated } from "../redux/productsSlice.js";

// Form validation
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  brand: Yup.string().required("Brand is required"),
  category: Yup.string().required("Category is required"),
  price: Yup.number()
    .typeError("Enter a valid price")
    .moreThan(0)
    .required("Required"),
  rating: Yup.number().min(0).max(5).required("Required"),
  stock: Yup.number().integer().min(0).required("Required"),
  image: Yup.string()
    .url("Enter a valid image URL")
    .required("Image is required"),
  description: Yup.string(),
});

function EditProduct({ products }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Find product using ID
  const product = products.find((item) => String(item.id) === id);

  // Check if product exists
  if (!product) {
    return (
      <main className="admin-page">
        <Container>
          <Alert variant="warning">
            Product not found.{" "}
            <Link to="/product/list">Return to product list</Link>
          </Alert>
        </Container>
      </main>
    );
  }

  // Initial form values
  const initialValues = {
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: product.price,
    rating: product.rating,
    stock: product.stock,
    image: product.image,
    description: product.description || "",
  };

  // Update product
  const handleSubmit = (values) => {
    dispatch(
      productUpdated({
        id: product.id,
        updates: {
          ...values,
          price: Number(values.price),
          rating: Number(values.rating),
          stock: Number(values.stock),
        },
      }),
    );

    toast.success("Product updated successfully!");
    navigate("/product/list");
  };

  return (
    <main className="admin-page">
      <Container>
        <header className="account-page-heading admin-form-heading">
          <p className="section-eyebrow">Administration</p>
          <h1>Edit Product</h1>
          <p className="product-listing-description">
            Update the details for this shoe.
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
            }) => (
              <Form noValidate onSubmit={handleSubmit}>
                <Row className="g-3">
                  {/* Product Name */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Product Name</Form.Label>
                      <Form.Control
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.name && !!errors.name}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Brand */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Brand</Form.Label>
                      <Form.Control
                        name="brand"
                        value={values.brand}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.brand && !!errors.brand}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.brand}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Category */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Category</Form.Label>
                      <Form.Control
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.category && !!errors.category}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.category}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Price */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Price (₹)</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        value={values.price}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.price && !!errors.price}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.price}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Rating */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Rating (0-5)</Form.Label>
                      <Form.Control
                        type="number"
                        name="rating"
                        value={values.rating}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.rating && !!errors.rating}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.rating}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Stock */}
                  <Col md={6}>
                    <Form.Group className="account-field">
                      <Form.Label>Stock</Form.Label>
                      <Form.Control
                        type="number"
                        name="stock"
                        value={values.stock}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.stock && !!errors.stock}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.stock}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Image URL */}
                  <Col md={12}>
                    <Form.Group className="account-field">
                      <Form.Label>Image URL</Form.Label>
                      <Form.Control
                        name="image"
                        value={values.image}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.image && !!errors.image}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.image}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  {/* Description */}
                  <Col md={12}>
                    <Form.Group className="account-field">
                      <Form.Label>Description</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="description"
                        value={values.description}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Buttons */}
                <div className="admin-form-actions">
                  <Link to="/product/list" className="btn btn-outline-dark">
                    Cancel
                  </Link>

                  <Button type="submit">Save Changes</Button>
                </div>
              </Form>
            )}
          </Formik>
        </section>
      </Container>
    </main>
  );
}

export default EditProduct;
