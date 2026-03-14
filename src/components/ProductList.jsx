import ProductCard from "./ProductCard";
import "../styles/ProductList.css";

function ProductList({ products = [], onAddToCart }) {
  if (!products.length) {
    return <p className="no-products">No products available</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;