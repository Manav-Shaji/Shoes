import {
  Badge,
  Card,
  Col,
  Container,
  Form,
  Row,
  Table,
} from "react-bootstrap";
import {
  ShieldCheck,
  Store,
  UsersRound,
  Boxes,
  PackageCheck,
  TriangleAlert,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  ORDER_STATUSES,
  updateOrderStatus,
} from "../../redux/ordersSlice.js";
const LOW_STOCK_THRESHOLD = 5;
const ROLE_CARDS = [
  {
    role: "user",
    label: "Users",
    description: "Customer accounts",
    icon: UsersRound,
  },
  {
    role: "seller",
    label: "Sellers",
    description: "Store partners",
    icon: Store,
  },
  {
    role: "admin",
    label: "Admins",
    description: "Administrators",
    icon: ShieldCheck,
  },
];
function Dashboard() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const products = useSelector((state) => state.products);
  const orders = useSelector((state) => state.orders);
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  const roleCards = ROLE_CARDS.map((card) => ({
    ...card,
    count: users.filter((user) => user.role === card.role).length,
  }));
  const stockUnits = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0,
  );
  const lowStockProducts = products.filter(
    (product) => Number(product.stock || 0) <= LOW_STOCK_THRESHOLD,
  );
  const handleStatusChange = (orderId, status) => {
    dispatch(updateOrderStatus({ orderId, status }));
    toast.success(`Order ${orderId} updated to ${status}.`);
  };

  return (
    <main className="admin-page dashboard-page">
      <Container>
        <header className="dashboard-heading mb-4">
          <div>
            <p className="section-eyebrow">Store operations</p>
            <h1 className="mb-2">Dashboard</h1>
            <p className="text-body-secondary mb-0">
              A quick view of your accounts and shoe inventory.
            </p>
          </div>
          <Badge bg="light" text="dark" className="dashboard-live-badge">
            Current store data
          </Badge>
        </header>
        <section aria-labelledby="orders-heading" className="mb-5">
          <div className="mb-3">
            <p className="section-eyebrow mb-1">Fulfilment</p>
            <h2 id="orders-heading" className="h4 mb-0">
              Received orders
            </h2>
          </div>
          <Card className="dashboard-orders-panel">
            <Card.Header className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div>
                <h3 className="h5 mb-1">Order list</h3>
                <p className="text-body-secondary mb-0">
                  Update the fulfilment status for each received order.
                </p>
              </div>
              <Badge bg={sortedOrders.length ? "primary" : "secondary"}>
                {sortedOrders.length}{" "}
                {sortedOrders.length === 1 ? "order" : "orders"}
              </Badge>
            </Card.Header>
            <Card.Body className="p-0">
              {sortedOrders.length === 0 ? (
                <p className="dashboard-empty-state mb-0">
                  No orders have been received yet.
                </p>
              ) : (
                <div className="table-responsive">
                  <Table
                    hover
                    className="admin-table dashboard-orders-table mb-0 align-middle">
                    <thead>
                      <tr>
                        <th scope="col">Order</th>
                        <th scope="col">Customer</th>
                        <th scope="col">Placed</th>
                        <th scope="col">Items</th>
                        <th scope="col">Total</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="fw-semibold">{order.id}</td>
                          <td>
                            <div>{order.shippingDetails?.fullName || "Customer"}</div>
                            <small className="text-body-secondary">
                              {order.userEmail}
                            </small>
                          </td>
                          <td>
                            {new Date(order.date).toLocaleString("en-IN", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </td>
                          <td>{order.totalItems}</td>
                          <td>
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </td>
                          <td>
                            <Form.Select
                              size="sm"
                              value={order.orderStatus || "PLACED"}
                              onChange={(event) =>
                                handleStatusChange(order.id, event.target.value)
                              }
                              aria-label={`Update status for order ${order.id}`}
                              className="dashboard-order-status-select">
                              {ORDER_STATUSES.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </Form.Select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </section>
        <section aria-labelledby="accounts-heading" className="mb-5">
          <div className="d-flex align-items-end justify-content-between mb-3">
            <div>
              <p className="section-eyebrow mb-1">People</p>
              <h2 id="accounts-heading" className="h4 mb-0">
                Accounts by role
              </h2>
            </div>
          </div>
          <Row className="g-3">
            {roleCards.map(({ role, label, description, count, icon: Icon }) => (
              <Col key={role} xs={12} md={4}>
                <Card className={`dashboard-role-card dashboard-role-${role}`}>
                  <Card.Body className="d-flex align-items-center gap-3 p-4">
                    <span className="dashboard-role-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <div className="flex-grow-1">
                      <p className="text-body-secondary mb-1">{label}</p>
                      <p className="dashboard-role-count mb-1">
                        {count.toLocaleString("en-IN")}
                      </p>
                      <small className="text-body-secondary">
                        {description}
                      </small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
        <section aria-labelledby="inventory-heading">
          <div className="mb-3">
            <p className="section-eyebrow mb-1">Catalog</p>
            <h2 id="inventory-heading" className="h4 mb-0">
              Inventory health
            </h2>
          </div>
          <Row className="g-3">
            <Col xs={12} sm={6} lg={4}>
              <Card className="dashboard-inventory-card h-100">
                <Card.Body className="d-flex align-items-start gap-3 p-4">
                  <Boxes
                    className="dashboard-inventory-icon"
                    size={21}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-body-secondary mb-1">Products listed</p>
                    <p className="dashboard-inventory-value mb-0">
                      {products.length.toLocaleString("en-IN")}
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} sm={6} lg={4}>
              <Card className="dashboard-inventory-card h-100">
                <Card.Body className="d-flex align-items-start gap-3 p-4">
                  <PackageCheck
                    className="dashboard-inventory-icon"
                    size={21}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-body-secondary mb-1">Units in stock</p>
                    <p className="dashboard-inventory-value mb-0">
                      {stockUnits.toLocaleString("en-IN")}
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} lg={4}>
              <Card className="dashboard-inventory-card h-100">
                <Card.Body className="d-flex align-items-start gap-3 p-4">
                  <TriangleAlert
                    className="dashboard-inventory-icon"
                    size={21}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-body-secondary mb-1">
                      Low-stock products
                    </p>
                    <p className="dashboard-inventory-value mb-0">
                      {lowStockProducts.length.toLocaleString("en-IN")}
                    </p>
                    <small className="text-body-secondary">
                      {`At or below ${LOW_STOCK_THRESHOLD} units`}
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <Card className="dashboard-stock-panel mt-4">
            <Card.Header className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <h3 className="h5 mb-0">Replenishment watch</h3>
              <Badge bg={lowStockProducts.length ? "warning" : "success"}>
                {lowStockProducts.length
                  ? `${lowStockProducts.length} need attention`
                  : "Stock levels look good"}
              </Badge>
            </Card.Header>
            <Card.Body className="p-0">
              {lowStockProducts.length === 0 ? (
                <p className="dashboard-empty-state mb-0">
                  No products are currently at or below{" "}
                  {LOW_STOCK_THRESHOLD} units.
                </p>
              ) : (
                <div className="table-responsive">
                  <Table hover className="mb-0 align-middle">
                    <thead>
                      <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Brand</th>
                        <th scope="col">Stock remaining</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lowStockProducts.map((product) => (
                        <tr key={product.id}>
                          <td className="fw-semibold">{product.name}</td>
                          <td>{product.brand}</td>
                          <td>
                            <Badge bg="warning" text="dark">
                              {Number(product.stock || 0)}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </section>
      </Container>
    </main>
  );
}
export default Dashboard;
