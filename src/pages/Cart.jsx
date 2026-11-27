import { Container, Table } from "react-bootstrap";
import { Link } from "react-router-dom";

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

function Cart({ cartItems }) {
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className="account-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">Your selection</p>
          <h1>Shopping Cart</h1>
        </header>
        <div className="cart-panel">
          <div className="table-responsive">
            <Table hover className="cart-table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">S.No.</th>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="cart-empty">
                      Your cart is empty
                    </td>
                  </tr>
                ) : (
                  cartItems.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="cart-product">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="cart-product-image"
                            loading="lazy"
                          />
                          <div>
                            <strong>{item.name}</strong>
                            <div className="text-muted">{item.brand}</div>
                          </div>
                        </div>
                      </td>
                      <td>{formatPrice(item.price)}</td>
                      <td>{item.quantity}</td>
                      <td>{formatPrice(item.price * item.quantity)}</td>
                    </tr>
                  ))
                )}
              </tbody>
              {cartItems.length > 0 && (
                <tfoot>
                  <tr>
                    <th colSpan="4" className="text-end">
                      Grand total
                    </th>
                    <th>{formatPrice(grandTotal)}</th>
                  </tr>
                </tfoot>
              )}
            </Table>
          </div>
        </div>
        {cartItems.length === 0 && (
          <div className="mt-4">
            <Link to="/shoes" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        )}
      </Container>
    </main>
  );
}

export default Cart;
