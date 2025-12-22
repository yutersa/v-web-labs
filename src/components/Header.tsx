import { useStore } from '../store';

interface HeaderProps {
  onNavigate: (page: 'home' | 'cart') => void;
}

export const Header = ({ onNavigate }: HeaderProps) => {
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const searchQuery = useStore((state) => state.searchQuery);
  const products = useStore((state) => state.products);
  const addToCart = useStore((state) => state.addToCart);

  const searchResults = products.filter((p) => 
    searchQuery && p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="header">
      <div className="container header__container">
        <a
          href="#"
          className="header__logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <img src="/home.svg" alt="Главная" className="header__icon" />
        </a>
        <div className="search-bar-wrapper">
          <div className="search-bar">
            <img src="/search.svg" alt="Поиск" className="search-bar__icon" />
            <input
              type="text"
              id="searchInput"
              placeholder="Поиск..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {searchQuery && searchResults.length > 0 && (
            <div className="search-results" style={{ display: 'block' }}>
              {searchResults.map((product) => (
                <div key={product.id} className="search-result-item">
                  <span className="search-result-title">{product.title}</span>
                  <span className="search-result-price">{product.price}</span>
                  <div className="search-result-actions">
                    <button className="search-action-btn">
                      <img src="/liked.svg" alt="Избранное" />
                    </button>
                    <button 
                      className="search-action-btn"
                      onClick={(e) => {
                         e.stopPropagation();
                         addToCart(product);
                      }}
                    >
                      <img src="/cart.svg" alt="В корзину" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="header__actions">
          <a href="#">
            <img src="/liked.svg" alt="Избранное" className="header__icon" />
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('cart');
            }}
          >
            <img src="/cart.svg" alt="Корзина" className="header__icon" />
          </a>
        </div>
      </div>
    </header>
  );
};