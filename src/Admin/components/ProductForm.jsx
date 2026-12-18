import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  brand: Yup.string().required("Brand is required"),
  category: Yup.string().required("Category is required"),
  price: Yup.number()
    .typeError("Enter a valid price")
    .moreThan(0)
    .required("Required"),
  rating: Yup.number()
    .typeError("Enter a valid rating")
    .min(0)
    .max(5)
    .required("Required"),
  stock: Yup.number()
    .typeError("Enter a valid stock")
    .integer()
    .min(0)
    .required("Required"),
  image: Yup.string()
    .url("Enter a valid image URL")
    .required("Image is required"),
  description: Yup.string(),
});

function ProductForm({ initialValues, onSubmit, submitLabel }) {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        onSubmit({
          ...values,
          price: Number(values.price),
          rating: Number(values.rating),
          stock: Number(values.stock),
        });
      }}>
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
            <Col md={6}>
              <Form.Group className="account-field">
                <Form.Label>Product Name</Form.Label>
                <Form.Control
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.name && !!errors.name}
                  placeholder="Enter product name"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="account-field">
                <Form.Label>Brand</Form.Label>
                <Form.Control
                  name="brand"
                  value={values.brand}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.brand && !!errors.brand}
                  placeholder="Enter brand"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.brand}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="account-field">
                <Form.Label>Category</Form.Label>
                <Form.Control
                  name="category"
                  value={values.category}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.category && !!errors.category}
                  placeholder="Enter category"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.category}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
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
                  placeholder="Enter price"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.price}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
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
                  placeholder="Enter rating"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.rating}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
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
                  placeholder="Enter stock"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.stock}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="account-field">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  name="image"
                  value={values.image}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.image && !!errors.image}
                  placeholder="Enter image URL"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.image}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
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
                  placeholder="Enter product description"
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="admin-form-actions">
            <Button as={Link} to="/product/list" variant="outline-dark">
              Cancel
            </Button>
            <Button type="submit">{submitLabel}</Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default ProductForm;
