import "../styles/ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const { image, name, description, price, category } = product;

  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p className="description">{description}</p>

      <p className="price">${price.toFixed(2)}</p>

      <span className="category">{category}</span>

      <button
        className="add-to-cart-btn"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;