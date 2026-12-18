import { Button, Container } from "react-bootstrap";
import { BsArrowUpRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ShoeCarousel from "../components/ShoeCarousel";
function Home({ products, handleAddToCart }) {
  const featuredProducts = products.slice(0, 4);
  const categories = [...new Set(products.map((product) => product.category))];
  return (
    <main className="home-page">
      <ShoeCarousel />
      <Container className="home-content">
        <section className="home-featured" aria-labelledby="featured-heading">
          <div className="home-section-heading">
            <div>
              <p className="section-eyebrow">The edit</p>
              <h2 id="featured-heading">Built for every day.</h2>
              <p className="section-description">
                Versatile silhouettes, dependable comfort, and details made to
                move.
              </p>
            </div>
            <Button as={Link} variant="outline-dark" to="/products">
              View all products
            </Button>
          </div>
          <ProductCard
            products={featuredProducts}
            handleAddToCart={handleAddToCart}
          />
        </section>
        <section
          className="home-categories"
          aria-labelledby="categories-heading"
        >
          <div className="home-section-heading">
            <div>
              <p className="section-eyebrow">Find your fit</p>
              <h2 id="categories-heading">Shop by category.</h2>
            </div>
          </div>
          <div className="home-category-grid">
            {categories.map((category) => (
              <Link
                className="home-category-link"
                key={category}
                to={`/categories/${encodeURIComponent(category)}`}
              >
                <span>{category}</span>
                <BsArrowUpRight
                  className="home-category-arrow"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
export default Home;
