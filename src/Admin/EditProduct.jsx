import { Alert, Container } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { productUpdated } from "../redux/productsSlice.js";
import ProductForm from "./components/ProductForm.jsx";

function EditProduct({ products }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === id);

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

  const handleSubmit = (updates) => {
    dispatch(productUpdated({ id: product.id, updates }));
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
          <ProductForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
          />
        </section>
      </Container>
    </main>
  );
}

export default EditProduct;
