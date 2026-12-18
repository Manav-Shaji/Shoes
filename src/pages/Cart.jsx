import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Container, Modal, Table } from "react-bootstrap";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  decreaseQuantity,
  increaseCartItemQuantity,
  removeCartItem,
} from "../redux/cartSlice.js";

function Cart({ cartItems }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.currentUser);
  const [selectedItem, setSelectedItem] = useState(null);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const grandTotal = cartItems.reduce((total, item) => {
    const product = products.find((product) => product.id === item.id);
    return total + (product ? product.price : item.price) * item.quantity;
  }, 0);

  const handleRemove = () => {
    if (!selectedItem) return;
    dispatch(removeCartItem(selectedItem.id));
    setSelectedItem(null);
  };

  const handleCheckout = () => {
    if (!user) {
      toast.info("Please log in to checkout");
      navigate("/login", {
        state: { from: { pathname: "/checkout" } },
      });
      return;
    }
    navigate("/checkout");
  };

  return (
    <main className="account-page">
      <Container>
        <header className="account-page-heading">
          <p className="section-eyebrow">Your selection</p>
          <h1>Shopping Cart</h1>
        </header>
        {cartItems.length === 0 ? (
          <div className="cart-panel cart-empty-state" role="status">
            <h2>Your cart is empty</h2>
            <p>Add a product to display here.</p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-panel">
            <div className="table-responsive">
              <Table hover className="cart-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => {
                    const product = products.find(
                      (product) => product.id === item.id,
                    );
                    const currentItem = product || item;
                    const stock = product ? product.stock : 0;
                    const subtotal = currentItem.price * item.quantity;

                    return (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>
                          <div className="cart-product">
                            <img
                              src={currentItem.image}
                              alt={currentItem.name}
                              className="cart-product-image"
                            />
                            <div>
                              <strong>{currentItem.name}</strong>
                              <div className="text-muted">
                                {currentItem.brand}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>₹{currentItem.price.toLocaleString("en-IN")}</td>
                        <td>
                          <div className="cart-quantity-control">
                            <Button
                              variant="outline-secondary"
                              className="cart-quantity-button"
                              aria-label={`Decrease ${item.name} quantity`}
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                dispatch(decreaseQuantity(item.id))
                              }>
                              <Minus size={16} />
                            </Button>
                            <span className="cart-quantity-value">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline-secondary"
                              className="cart-quantity-button"
                              aria-label={`Increase ${item.name} quantity`}
                              disabled={item.quantity >= stock}
                              onClick={() =>
                                dispatch(increaseCartItemQuantity(item.id))
                              }>
                              <Plus size={16} />
                            </Button>
                          </div>
                        </td>
                        <td>₹{subtotal.toLocaleString("en-IN")}</td>
                        <td>
                          <Button
                            variant="outline-danger"
                            className="cart-remove-button"
                            aria-label={`Remove ${item.name} from cart`}
                            title={`Remove ${item.name}`}
                            onClick={() => setSelectedItem(item)}>
                            <Trash2 size={18} />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
            <div className="cart-summary">
              <div className="cart-summary-details">
                <span>{totalItems} items</span>
                <div className="cart-summary-total">
                  <span>Grand Total</span>
                  <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
                </div>
              </div>
              <Button className="cart-checkout-button" onClick={handleCheckout}>
                Checkout
              </Button>
            </div>
          </div>
        )}
      </Container>
      <Modal
        className="store-confirm-modal"
        show={Boolean(selectedItem)}
        onHide={() => setSelectedItem(null)}
        centered
        aria-labelledby="cart-remove-modal-title">
        <Modal.Header closeButton>
          <Modal.Title
            id="cart-remove-modal-title"
            className="store-confirm-title">
            <span className="store-confirm-icon">
              <Trash2 size={19} />
            </span>
            <span>Remove item from cart?</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="store-confirm-message">
            Remove <strong>{selectedItem?.name}</strong> from your cart?
          </p>
          <p className="store-confirm-note mb-0">
            The item and its quantity will be removed from your cart.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-dark" onClick={() => setSelectedItem(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleRemove}>
            Remove item
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}

export default Cart;
