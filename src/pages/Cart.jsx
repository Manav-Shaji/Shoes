import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Container, Modal, Table } from "react-bootstrap";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  clearCart,
  decreaseQuantity,
  increaseCartItemQuantity,
  removeCartItem,
} from "../redux/cartSlice.js";
import { orderPlaced } from "../redux/ordersSlice.js";
import { stockPurchased } from "../redux/productsSlice.js";
function Cart({ cartItems }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const products = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.currentUser);
  const [selectedItem, setSelectedItem] = useState(null);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const grandTotal = cartItems.reduce(
    (total, item) => {
      const product = products.find((product) => product.id === item.id);
      return total + (product ? product.price : item.price) * item.quantity;
    },
    0,
  );
  const closeModal = () => {
    setSelectedItem(null);
  };
  const handleRemove = () => {
    if (!selectedItem) return;
    dispatch(removeCartItem(selectedItem.id));
    closeModal();
  };
  const handleIncrease = (id) => {
    dispatch(increaseCartItemQuantity(id));
  };
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };
  const handleCheckout = () => {
    if (!user) {
      toast.info("Please log in to checkout");
      navigate("/login", {
        state: { from: location },
      });
      return;
    }
    const unavailableItem = cartItems.find((item) => {
      const product = products.find((product) => product.id === item.id);
      return !product || item.quantity > product.stock;
    });
    if (unavailableItem) {
      toast.error("Not enough stock for " + unavailableItem.name);
      return;
    }
    const items = cartItems.map((item) => {
      const product = products.find((product) => product.id === item.id);
      return {
        id: item.id,
        name: product.name,
        brand: product.brand,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
      };
    });
    const order = {
      id: "ORD-" + new Date().getTime(),
      userEmail: user.email,
      date: new Date().toISOString(),
      items: items,
      totalItems: totalItems,
      totalAmount: grandTotal,
    };
    dispatch(stockPurchased(items));
    dispatch(orderPlaced(order));
    dispatch(clearCart());
    toast.success("Order placed successfully");
    navigate("/user/orders");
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
                    const stock = product ? product.stock : 0;
                    const liveItem = product || item;
                    const subtotal = liveItem.price * item.quantity;
                    return (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>
                          <div className="cart-product">
                            <img
                              src={liveItem.image}
                              alt={liveItem.name}
                              className="cart-product-image"
                            />
                            <div>
                              <strong>{liveItem.name}</strong>
                              <div className="text-muted">{liveItem.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td>₹{liveItem.price.toLocaleString("en-IN")}</td>
                        <td>
                          <div className="cart-quantity-control">
                            <Button
                              type="button"
                              variant="outline-secondary"
                              className="cart-quantity-button"
                              aria-label={`Decrease ${item.name} quantity`}
                              disabled={item.quantity <= 1}
                              onClick={() => handleDecrease(item.id)}>
                              <Minus size={16} />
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
                              onClick={() => handleIncrease(item.id)}>
                              <Plus size={16} />
                            </Button>
                          </div>
                        </td>
                        <td>₹{subtotal.toLocaleString("en-IN")}</td>
                        <td>
                          <Button
                            type="button"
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
              <Button
                type="button"
                className="cart-checkout-button"
                onClick={handleCheckout}>
                Checkout
              </Button>
            </div>
          </div>
        )}
      </Container>
      <Modal
        className="store-confirm-modal"
        show={Boolean(selectedItem)}
        onHide={closeModal}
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
          <Button variant="outline-dark" onClick={closeModal}>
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
