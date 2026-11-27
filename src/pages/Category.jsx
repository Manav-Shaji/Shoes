import { Container } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Category({ handleAddToCart }) {
  const { category = "" } = useParams();
  const normalizedCategory = category
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase();
  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === normalizedCategory,
  );
  const categoryTitle =
    categoryProducts[0]?.category ||
    normalizedCategory.replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main className="product-listing-page">
      <Container>
        <header className="product-listing-heading">
          <div>
            <p className="section-eyebrow">Shop by category</p>
            <h1>{categoryTitle || "Category"}</h1>
            <p className="product-listing-description">
              {categoryProducts.length > 0
                ? `Explore ${categoryProducts.length} ${categoryProducts.length === 1 ? "style" : "styles"} in this collection.`
                : "Explore the collection and find your next pair."}
            </p>
          </div>
          {categoryProducts.length > 0 && (
            <span className="product-listing-count">
              {categoryProducts.length}{" "}
              {categoryProducts.length === 1 ? "style" : "styles"}
            </span>
          )}
        </header>
        {categoryProducts.length > 0 ? (
          <ProductCard
            products={categoryProducts}
            handleAddToCart={handleAddToCart}
          />
        ) : (
          <div className="product-listing-empty" role="status">
            <h2>No shoes found in this category.</h2>
            <p>Browse the full collection to find a pair that fits.</p>
            <Link className="btn btn-primary" to="/shoes">
              Shop all shoes
            </Link>
          </div>
        )}
      </Container>
    </main>
  );
}

export default Category;
