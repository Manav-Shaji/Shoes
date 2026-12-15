import { Badge, Button, Col, Container, Row } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { BsStarFill } from "react-icons/bs";
import { useSelector } from "react-redux";
function ProductDetails({ products, handleAddToCart }) {
  const { id } = useParams();
  const cartItems = useSelector((state) => state.cart);
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    return (
      <Container
        as="main"
        className="product-detail-page product-not-found text-center"
      >
        <p className="section-eyebrow">Product details</p>
        <h1>Product not found.</h1>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </Container>
    );
  }
  const isOutOfStock = product.stock < 1;
  const isInCart = cartItems.some((item) => item.id === product.id);
  return (
    <Container as="main" className="product-detail-page">
      <Row className="g-3 g-lg-4 align-items-center">
        <Col md={6}>
          <div className="product-detail-image-wrap">
            <img
              src={product.image}
              alt={`${product.name} by ${product.brand}`}
              className="product-detail-image"
              fetchPriority="high"
            />
          </div>
        </Col>
        <Col md={6}>
          <div className="product-detail-copy">
            <Badge bg="light" text="dark" className="product-detail-category">
              {product.category}
            </Badge>
            <p className="product-detail-brand">{product.brand}</p>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <p className="product-detail-rating">
              <BsStarFill aria-hidden="true" />
              <span>Rated {product.rating} out of 5</span>
            </p>
            <p className="product-detail-stock">
              <span
                className={isOutOfStock ? "out-of-stock" : ""}
                aria-hidden="true"
              />
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Currently out of stock"}
            </p>
            {product.description && (
              <p className="product-detail-description">
                {product.description}
              </p>
            )}
            <div className="product-detail-actions">
              <Button
                variant="primary"
                className="product-detail-add"
                disabled={isOutOfStock && !isInCart}
                as={isInCart ? Link : "button"}
                to={isInCart ? "/cart" : undefined}
                onClick={
                  isInCart ? undefined : () => handleAddToCart(product)
                }
              >
                {isInCart
                  ? "Go to Cart"
                  : isOutOfStock
                    ? "Out of Stock"
                    : "Add to Cart"}
              </Button>
            </div>
            <Link to="/" className="product-detail-back">
              Continue browsing
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
export default ProductDetails;
