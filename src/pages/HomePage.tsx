import { useStore } from '../store';
import { ProductCard } from '../components/ProductCard';

export const HomePage = () => {
  const products = useStore((state) => state.products);
  const searchQuery = useStore((state) => state.searchQuery);
  const addToCart = useStore((state) => state.addToCart);
  const cart = useStore((state) => state.cart);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hoodies = filteredProducts.filter((p) => p.id.startsWith('h'));
  const shorts = filteredProducts.filter((p) => p.id.startsWith('s'));

  return (
    <>
      <div className="mobile-search-wrapper">
        <div className="search-bar-wrapper">
           {/* Mobile search is handled by Header via Store state */}
        </div>
      </div>

      {hoodies.length > 0 && (
        <section className="products-section">
          <h2 className="section-title">Худи</h2>
          <div className="product-grid">
            {hoodies.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isInCart={cart.some((item) => item.id === product.id)}
                onAdd={() => addToCart(product)}
              />
            ))}
          </div>
        </section>
      )}

      {shorts.length > 0 && (
        <section className="products-section">
          <h2 className="section-title">Шорты</h2>
          <div className="product-grid">
            {shorts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isInCart={cart.some((item) => item.id === product.id)}
                onAdd={() => addToCart(product)}
              />
            ))}
          </div>
        </section>
      )}
      
      {filteredProducts.length === 0 && (
        <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
          Товары не найдены
        </div>
      )}
    </>
  );
};