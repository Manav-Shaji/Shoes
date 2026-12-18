import { Container } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { productAdded } from "../redux/productsSlice.js";
import ProductForm from "./components/ProductForm.jsx";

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

function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (productData) => {
    dispatch(productAdded(productData));
    toast.success("Product added successfully!");
    navigate("/product/list");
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
          <ProductForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitLabel="Save Product"
          />
        </section>
      </Container>
    </main>
  );
}

export default AddProduct;
