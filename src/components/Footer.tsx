interface FooterProps {
  currentPage: 'home' | 'cart';
  onNavigate: (page: 'home' | 'cart') => void;
}

export const Footer = ({ currentPage, onNavigate }: FooterProps) => {
  return (
    <>
      <footer className="footer-desktop">
        <div className="container">
          <p>© 2025 Магазин</p>
          <a href="#">Политика и безопасность</a>
          <a href="#">Cookie</a>
        </div>
      </footer>

      <nav className="footer-mobile">
        <a
          href="#"
          className={`footer-mobile__link ${
            currentPage === 'home' ? 'footer-mobile__link--active' : ''
          }`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <img src="/home.svg" alt="" />
          <span>Главная</span>
        </a>
        <a href="#" className="footer-mobile__link">
          <img src="/liked.svg" alt="" />
          <span>Избранное</span>
        </a>
        <a
          href="#"
          className={`footer-mobile__link ${
            currentPage === 'cart' ? 'footer-mobile__link--active' : ''
          }`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('cart');
          }}
        >
          <img src="/cart.svg" alt="" />
          <span>Корзина</span>
        </a>
      </nav>
    </>
  );
};