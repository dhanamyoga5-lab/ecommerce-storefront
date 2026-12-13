
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Home({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');

 const fetchProducts = async () => {
  try {
    setLoading(true);
    setError('');

    const [productResponse, categoryResponse] =
      await Promise.all([
        fetch('https://fakestoreapi.com/products'),
        fetch('https://fakestoreapi.com/products/categories')
      ]);

    if (!productResponse.ok || !categoryResponse.ok) {
      throw new Error('Failed to load products.');
    }

    const productData = await productResponse.json();
    const categoryData = await categoryResponse.json();

    setProducts(productData);
    setCategories(categoryData);
  } catch (err) {
    setError('Unable to load products. Please try again.');
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchProducts();
}, []);

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === 'low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="home-container">
      <section className="hero">
        <h1>Discover Your Style</h1>
        <p>Find amazing products at amazing prices.</p>
      </section>

      <section className="products-section">
        <h2>Our Products</h2>
         
         <p className="product-count">
  Showing {filteredProducts.length} products
</p>
        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
  type="button"
  onClick={() => setSearch('')}
  className="clear-search"
>
  Clear
</button>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {loading && <p className="status-message">Loading products...</p>}

        {error && (
  <div className="error-message">
    <p>{error}</p>
    <button type="button" onClick={fetchProducts}>
      Try Again
    </button>
  </div>
)}
        {!loading && !error && (
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))
            ) : (
              <p>No products found.</p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
