
import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.title}</h3>

        <div className="product-rating">
          ⭐ {product.rating?.rate || 'N/A'}
          <span>({product.rating?.count || 0} reviews)</span>
        </div>

        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>

          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="details-link"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
