import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { CheckCircle2, PackageCheck, ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function OrderSuccess() {
  const { orderId } = useParams();
  const user = useSelector((state) => state.user.currentUser);
  const order = useSelector((state) =>
    state.orders.find(
      (item) =>
        item.id === orderId && item.userEmail === user?.email,
    ),
  );

  if (!order) {
    return (
      <main className="account-page order-success-page">
        <Container>
          <Card className="order-success-card order-success-not-found">
            <Card.Body>
              <ShoppingBag aria-hidden="true" size={32} />
              <h1>Order not found</h1>
              <p>
                We could not find this order. You can review your orders from
                your account.
              </p>
              <Button as={Link} to="/user/orders" variant="primary">
                View my orders
              </Button>
            </Card.Body>
          </Card>
        </Container>
      </main>
    );
  }

  const orderDate = new Date(order.date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const deliveryAddress = [
    order.shippingDetails.address,
    order.shippingDetails.city,
    order.shippingDetails.state,
    order.shippingDetails.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <main className="account-page order-success-page">
      <Container>
        <Card className="order-success-card">
          <Card.Body>
            <div className="order-success-heading">
              <div className="order-success-icon" aria-hidden="true">
                <CheckCircle2 size={38} />
              </div>
              <p className="section-eyebrow">Order confirmed</p>
              <h1>Your order is on its way</h1>
              <p>
                Thanks, {order.shippingDetails.fullName}. We have received your
                order and will prepare it for delivery.
              </p>
            </div>

            <div className="order-success-reference">
              <div>
                <span>Order number</span>
                <strong>{order.id}</strong>
              </div>
              <div>
                <span>Placed on</span>
                <strong>{orderDate}</strong>
              </div>
              <Badge bg={null} className="order-success-status">
                {order.orderStatus || "PLACED"}
              </Badge>
            </div>

            <Row className="g-2 order-success-details">
              <Col md={6}>
                <section className="order-success-detail">
                  <div className="order-success-detail-heading">
                    <PackageCheck aria-hidden="true" size={20} />
                    <h2>Delivery details</h2>
                  </div>
                  <p className="mb-0">
                    <strong>{order.shippingDetails.fullName}</strong>
                  </p>
                  <p className="mb-0">{deliveryAddress}</p>
                  <p className="text-muted mb-0">
                    Phone: {order.shippingDetails.phone}
                  </p>
                </section>
              </Col>
              <Col md={6}>
                <section className="order-success-detail">
                  <h2>Payment summary</h2>
                  <dl className="order-success-summary">
                    <div>
                      <dt>Method</dt>
                      <dd>
                        {order.payment?.method ??
                          order.paymentMethod ??
                          "Unavailable"}
                      </dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>{order.payment?.status ?? "PENDING"}</dd>
                    </div>
                    <div>
                      <dt>Items</dt>
                      <dd>{order.totalItems}</dd>
                    </div>
                    <div className="order-success-total">
                      <dt>Total</dt>
                      <dd>
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </dd>
                    </div>
                  </dl>
                </section>
              </Col>
            </Row>

            <div className="order-success-actions">
              <Button as={Link} to="/user/orders" variant="primary">
                View my orders
              </Button>
              <Button as={Link} to="/products" variant="outline-dark">
                Continue shopping
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </main>
  );
}

export default OrderSuccess;
