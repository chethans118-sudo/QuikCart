import "../styles/CartSidebar.css";

function CartSidebar({ isOpen, cart, onUpdateQuantity, onRemoveItem, onClose }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={onClose}>✕</button>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        cart.map((item) => {
          const { id, image, name, price, quantity } = item;

          return (
            <div key={id} className="cart-item">

              <img src={image} alt={name} width="50" />

              <div className="item-info">
                <h4>{name}</h4>
                <p>${price}</p>
              </div>

              <div className="quantity-controls">
                <button onClick={() => onUpdateQuantity(id, quantity - 1)}>
                  -
                </button>

                <span>{quantity}</span>

                <button onClick={() => onUpdateQuantity(id, quantity + 1)}>
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() => onRemoveItem(id)}
              >
                Remove
              </button>

            </div>
          );
        })
      )}

      <div className="cart-total">
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>

    </div>
  );
}

export default CartSidebar;