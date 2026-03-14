import "../styles/Header.css";

function Header({ cartItemCount, onCartClick }) {
  return (
    <header className="header">
      <h1 className="logo">QuickCart</h1>

      <button
        className="cart-button"
        onClick={onCartClick}
        aria-label="Open shopping cart"
      >
        Cart

        {cartItemCount > 0 && (
          <span className="cart-count">{cartItemCount}</span>
        )}
      </button>
    </header>
  );
}

export default Header;