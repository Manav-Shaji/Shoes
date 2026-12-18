import { Button, Card, Col, Container, Row, Table } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function UserDashboard() {
  const orders = useSelector((state) => state.orders);
  const user = useSelector((state) => state.user.currentUser);
  const userOrders = orders
    .filter((order) => order.userEmail === user?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalOrders = userOrders.length;
  const totalItems = userOrders.reduce(
    (total, order) => total + order.totalItems,
    0,
  );
  const totalAmount = userOrders.reduce(
    (total, order) => total + order.totalAmount,
    0,
  );
  const recentOrders = userOrders.slice(0, 3);
  return (
    <main className="account-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">My account</p>
          <h1>My Dashboard</h1>
        </header>
        <Row className="g-3 mb-4">
          <Col xs={12} md={4}>
            <Card>
              <Card.Body>
                <p className="text-muted mb-1">Total orders</p>
                <strong>{totalOrders}</strong>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card>
              <Card.Body>
                <p className="text-muted mb-1">Items ordered</p>
                <strong>{totalItems}</strong>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card>
              <Card.Body>
                <p className="text-muted mb-1">Total spent</p>
                <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        {recentOrders.length === 0 ? (
          <div className="cart-panel cart-empty-state">
            <h2>You have no orders yet</h2>
            <Button as={Link} to="/products" variant="primary">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <Card className="admin-table-panel">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h2 className="h5 mb-0">Recent orders</h2>
              <Link to="/user/orders">View all orders</Link>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table hover className="mb-0 align-middle">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date and time</th>
                      <th>Items</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{new Date(order.date).toLocaleString("en-IN")}</td>
                        <td>{order.totalItems}</td>
                        <td>₹{order.totalAmount.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        )}
      </Container>
    </main>
  );
}
export default UserDashboard;
