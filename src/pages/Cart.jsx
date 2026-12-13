
import { Link } from 'react-router-dom';

function Cart({ cart, onIncrease, onDecrease, onRemove }) {
  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
  <div className="empty-cart-icon">🛍️</div>
  <h1>Your Cart is Empty!</h1>
  <p>Looks like you haven't added anything to your cart yet.</p>
  <Link to="/" className="continue-button">
    Start Shopping
  </Link>
</div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)}</p>

              <div className="quantity-controls">
  <button
    type="button"
    aria-label={`Decrease quantity of ${item.title}`}
    onClick={() => onDecrease(item.id)}
  >
    -
  </button>

  <span>{item.quantity}</span>

  <button
    type="button"
    aria-label={`Increase quantity of ${item.title}`}
    onClick={() => onIncrease(item.id)}
  >
    +
  </button>
</div>

              <p>
                Item Total: ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
  type="button"
  className="remove-button"
  aria-label={`Remove ${item.title} from cart`}
  onClick={() => onRemove(item.id)}
>
  Remove
</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
  <h2>Order Summary</h2>

  <p>
    Total Items: {cart.reduce((total, item) => total + item.quantity, 0)}
  </p>

  <h3>Grand Total: ${grandTotal.toFixed(2)}</h3>
        <Link to="/" className="continue-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Cart;
