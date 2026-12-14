import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Container, Modal, Table } from "react-bootstrap";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  decreaseQuantity,
  increaseCartItemQuantity,
  removeCartItem,
} from "../redux/cartSlice.js";
function Cart({ cartItems }) {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const [itemToRemove, setItemToRemove] = useState(null);
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleCloseRemoveModal = () => {
    setItemToRemove(null);
  };

  const confirmRemoveItem = () => {
    if (!itemToRemove) {
      return;
    }

    dispatch(removeCartItem(itemToRemove.id));
    handleCloseRemoveModal();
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
            <Link to="/shoes" className="btn btn-primary">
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
                    const stock = product ? product.stock : 0;
                    return (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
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
                        <td>₹{item.price.toLocaleString("en-IN")}</td>
                        <td>
                          <div className="cart-quantity-control">
                            <Button
                              type="button"
                              variant="outline-secondary"
                              className="cart-quantity-button"
                              aria-label={`Decrease ${item.name} quantity`}
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                dispatch(decreaseQuantity(item.id))
                              }>
                              <Minus aria-hidden="true" size={16} />
                            </Button>
                            <span className="cart-quantity-value">
                              {item.quantity}
                            </span>
                            <Button
                              type="button"
                              variant="outline-secondary"
                              className="cart-quantity-button"
                              aria-label={`Increase ${item.name} quantity`}
                              disabled={item.quantity >= stock}
                              onClick={() =>
                                dispatch(increaseCartItemQuantity(item.id))
                              }>
                              <Plus aria-hidden="true" size={16} />
                            </Button>
                          </div>
                        </td>
                        <td>
                          ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </td>
                        <td>
                          <Button
                            type="button"
                            variant="outline-danger"
                            className="cart-remove-button"
                            aria-label={`Remove ${item.name} from cart`}
                            title={`Remove ${item.name}`}
                            onClick={() => setItemToRemove(item)}>
                            <Trash2 aria-hidden="true" size={18} />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan="5" className="text-end">
                      Grand Total
                    </th>
                    <th>₹{grandTotal.toLocaleString("en-IN")}</th>
                  </tr>
                </tfoot>
              </Table>
            </div>
          </div>
        )}
      </Container>
      <Modal
        className="store-confirm-modal"
        show={Boolean(itemToRemove)}
        onHide={handleCloseRemoveModal}
        centered
        aria-labelledby="cart-remove-modal-title">
        <Modal.Header closeButton>
          <Modal.Title
            id="cart-remove-modal-title"
            className="store-confirm-title">
            <span className="store-confirm-icon">
              <Trash2 aria-hidden="true" size={19} />
            </span>
            <span>Remove item from cart?</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="store-confirm-message">
            Remove <strong>{itemToRemove?.name}</strong> from your cart?
          </p>
          <p className="store-confirm-note mb-0">
            The item and its quantity will be removed from your cart.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-dark" onClick={handleCloseRemoveModal}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmRemoveItem}>
            Remove item
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}
export default Cart;
