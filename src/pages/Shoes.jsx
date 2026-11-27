import { Container } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Shoes({ handleAddToCart }) {
  return (
    <main className="product-listing-page">
      <Container>
        <header className="product-listing-heading">
          <div>
            <p className="section-eyebrow">The full collection</p>
            <h1>All shoes.</h1>
            <p className="product-listing-description">
              Find a pair for every pace, plan, and place.
            </p>
          </div>
          <span className="product-listing-count">
            {products.length} styles
          </span>
        </header>
        <ProductCard
          products={products}
          handleAddToCart={handleAddToCart}
        />
      </Container>
    </main>
  );
}

export default Shoes;
