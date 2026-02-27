import { useEffect, useState } from 'react';
import { ProductGrid } from '../components/ProductGrid';
import { fetchProducts } from '../services/api';

export const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((result) => setProducts(result))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container">
      <h1>Premium streetwear inspired storefront</h1>
      {loading ? <p>Loading latest drops...</p> : <ProductGrid products={products} />}
    </main>
  );
};
