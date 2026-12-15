import { Button, Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function ProductCard({ products, handleAddToCart }) {
  const cartItems = useSelector((state) => state.cart);
  return (
    <Row className="product-grid g-4">
      {products.map((product) => {
        const isInCart = cartItems.some((item) => item.id === product.id);
        return (
          <Col xs={12} sm={6} lg={4} xl={3} key={product.id}>
            <Card className="product-card h-100">
              <Link
                to={`/details/${product.id}`}
                className="product-card-image-link">
                <div className="product-card-image-wrap">
                  <Card.Img
                    src={product.image}
                    alt={product.name}
                    className="product-card-image"
                    loading="lazy"
                  />
                </div>
              </Link>
              <Card.Body className="product-card-body">
                <span className="product-card-brand">{product.brand}</span>
                <Card.Title className="product-card-title">
                  <Link
                    to={`/details/${product.id}`}
                    className="product-card-title-link">
                    {product.name}
                  </Link>
                </Card.Title>
                <span className="product-card-category">{product.category}</span>
                <div className="product-card-purchase">
                  <strong className="product-card-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>
                  {isInCart ? (
                    <Button
                      as={Link}
                      to="/cart"
                      className="product-card-add">
                      Go to Cart
                    </Button>
                  ) : (
                    <Button
                      disabled={product.stock < 1}
                      className="product-card-add"
                      onClick={() => handleAddToCart(product)}>
                      {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}

export default ProductCard;
