import { Badge, Button, Card, Container, Table } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function UserOrders() {
  const orders = useSelector((state) => state.orders);
  const user = useSelector((state) => state.user.currentUser);
  const userOrders = orders
    .filter((order) => order.userEmail === user?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <main className="account-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">My account</p>
          <h1>My Orders</h1>
        </header>
        {userOrders.length === 0 ? (
          <div className="cart-panel cart-empty-state">
            <h2>You have no orders yet</h2>
            <p>Your placed orders will appear here.</p>
            <Button as={Link} to="/products" variant="primary">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="d-grid gap-4">
            {userOrders.map((order) => (
              <Card className="admin-table-panel" key={order.id}>
                <Card.Header>
                  <div className="d-flex flex-wrap justify-content-between gap-2">
                    <div>
                      <strong>{order.id}</strong>
                      <div className="text-muted">
                        {new Date(order.date).toLocaleString("en-IN")}
                      </div>
                      <Badge
                        bg={null}
                        className={`user-order-status user-order-status-${(order.orderStatus || "PLACED").toLowerCase()}`}>
                        {order.orderStatus || "PLACED"}
                      </Badge>
                    </div>
                    <div className="text-end">
                      <div>{order.totalItems} items</div>
                      <strong>
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body className="p-0">
                  <div className="table-responsive">
                    <Table hover className="mb-0 align-middle">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Quantity</th>
                          <th>Price</th>
                          <th>Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="cart-product">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="cart-product-image"
                                />
                                <div>
                                  <strong>{item.name}</strong>
                                  <div className="text-muted">{item.brand}</div>
                                </div>
                              </div>
                            </td>
                            <td>{item.quantity}</td>
                            <td>₹{item.price.toLocaleString("en-IN")}</td>
                            <td>
                              ₹
                              {(item.price * item.quantity).toLocaleString(
                                "en-IN",
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
export default UserOrders;
