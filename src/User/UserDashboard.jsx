import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Row,
  Table,
} from "react-bootstrap";
import {
  CircleX,
  IndianRupee,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function UserDashboard() {
  const orders = useSelector((state) => state.orders);
  const user = useSelector((state) => state.user.currentUser);
  const userOrders = orders
    .filter((order) => order.userEmail === user?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalOrders = userOrders.length;
  const cancelledOrders = userOrders.filter(
    (order) => order.orderStatus === "CANCELLED",
  ).length;
  const totalItems = userOrders.reduce(
    (total, order) => total + order.totalItems,
    0,
  );
  const totalAmount = userOrders.reduce(
    (total, order) => total + order.totalAmount,
    0,
  );
  const recentOrders = userOrders.slice(0, 3);
  const firstName = user?.fullName?.trim().split(/\s+/)[0];
  const metrics = [
    {
      label: "Total orders",
      value: totalOrders,
      icon: ShoppingBag,
      className: "user-metric-orders",
    },
    {
      label: "Cancelled orders",
      value: cancelledOrders,
      icon: CircleX,
      className: "user-metric-cancelled",
    },
    {
      label: "Items ordered",
      value: totalItems,
      icon: Package,
      className: "user-metric-items",
    },
    {
      label: "Total order value",
      value: `₹${totalAmount.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      className: "user-metric-value",
    },
  ];
  return (
    <main className="account-page user-dashboard-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">My account</p>
          <h1>{firstName ? `Welcome back, ${firstName}` : "My Dashboard"}</h1>
          <p className="account-page-description">
            Review your order activity and keep track of recent purchases.
          </p>
        </header>
        <Row className="g-3 mb-4 user-metrics">
          {metrics.map(({ label, value, icon: Icon, className }) => (
            <Col xs={12} sm={6} lg={3} key={label}>
              <Card className={`user-metric-card ${className}`}>
                <Card.Body>
                  <div className="user-metric-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-muted mb-1">{label}</p>
                    <strong>{value}</strong>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        {recentOrders.length === 0 ? (
          <div className="cart-panel cart-empty-state user-dashboard-empty">
            <div className="user-dashboard-empty-icon" aria-hidden="true">
              <ShoppingBag size={28} />
            </div>
            <h2>Your first order starts here</h2>
            <p>Browse the collection and add something you love.</p>
            <Button as={Link} to="/products" variant="primary">
              Explore products
            </Button>
          </div>
        ) : (
          <Card className="admin-table-panel user-orders-panel">
            <Card.Header className="user-orders-panel-header">
              <div>
                <h2 className="h5 mb-1">Recent orders</h2>
                <p className="text-muted mb-0">
                  Your latest {recentOrders.length} purchases
                </p>
              </div>
              <Link className="user-orders-view-all" to="/user/orders">
                View all orders
              </Link>
            </Card.Header>
            <Card.Body className="p-0">
              <div
                className="table-responsive"
                role="region"
                aria-label="Recent orders table"
                tabIndex={0}>
                <Table
                  hover
                  className="mb-0 align-middle user-orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date and time</th>
                      <th>Items</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{new Date(order.date).toLocaleString("en-IN")}</td>
                        <td>{order.totalItems}</td>
                        <td>
                          <Badge
                            bg={null}
                            className={`user-order-status user-order-status-${(order.orderStatus || "PLACED").toLowerCase()}`}>
                            {order.orderStatus || "PLACED"}
                          </Badge>
                        </td>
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
