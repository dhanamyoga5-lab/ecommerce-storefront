
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Product not found');
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error('Product not found');
        }

        setProduct(data);
      } catch (err) {
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading product details...</p>;
  }

  if (error || !product) {
    return (
      <div className="status-message">
        <p className="error-message">
          {error || 'Product not found.'}
        </p>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-info">
        <p className="product-category">{product.category}</p>

        <h1>{product.title}</h1>

        <div className="product-rating">
          ⭐ {product.rating?.rate || 'N/A'}
          <span>({product.rating?.count || 0} reviews)</span>
        </div>

        <h2>${product.price.toFixed(2)}</h2>

        <p className="details-description">
          {product.description}
        </p>

        <button
          className="details-cart-button"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>

        <p className="back-link">
          <Link to="/">← Back to Products</Link>
        </p>
      </div>
    </div>
  );
}

export default ProductDetails;
