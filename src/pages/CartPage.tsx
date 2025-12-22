import { useStore } from '../store';
import { CartItem } from '../components/CartItem';

export const CartPage = () => {
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const toggleItemSelection = useStore((state) => state.toggleItemSelection);
  const toggleAllSelection = useStore((state) => state.toggleAllSelection);

  const parsePrice = (priceString: string): number => {
    return parseFloat(priceString.replace('₽', '').replace(/\s/g, ''));
  };

  const selectedItems = cart.filter(item => item.isSelected);

  const totalProducts = selectedItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const totalPrice = selectedItems.reduce((acc, item) => {
    return acc + parsePrice(item.price) * item.quantity;
  }, 0);

  const totalDiscount = selectedItems.reduce((acc, item) => {
    const itemPrice = parsePrice(item.price);
    const itemOldPrice = item.oldPrice ? parsePrice(item.oldPrice) : itemPrice;
    return acc + (itemOldPrice - itemPrice) * item.quantity;
  }, 0);

  const isAllSelected = cart.length > 0 && cart.every(item => item.isSelected);

  return (
    <div>
      <h1 className="page-title">Cart</h1>
      <div className="cart-layout">
        <div className="cart-items-container">
          <div className="cart-header">
            <label className="custom-checkbox">
              <input 
                type="checkbox" 
                checked={isAllSelected}
                onChange={(e) => toggleAllSelection(e.target.checked)}
              />
              <span></span> Select all
            </label>
            <button className="clear-cart-btn" onClick={clearCart}>
              <img src="/delete-icon.svg" alt="Очистить корзину" />
            </button>
          </div>
          
          <div className="cart-items-list">
            {cart.length === 0 ? (
              <p className="cart-empty-message">Ваша корзина пуста.</p>
            ) : (
              cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={() => removeFromCart(item.id)}
                  onIncrease={() => updateQuantity(item.id, 'increase')}
                  onDecrease={() => updateQuantity(item.id, 'decrease')}
                  onToggleSelect={() => toggleItemSelection(item.id)}
                />
              ))
            )}
          </div>
        </div>

        <div className="cart-summary">
          <div className="cart-summary__header">
            <h2 className="cart-summary__title">Your Cart</h2>
            <span>
              {totalProducts} {totalProducts === 1 ? 'Product' : 'Products'}
            </span>
          </div>
          <div className="cart-summary__row">
            <span>Products ({totalProducts})</span>
            <span>{totalPrice.toLocaleString('ru-RU')} ₽</span>
          </div>
          <div className="cart-summary__row">
            <span>Discount</span>
            <span style={{ color: 'red' }}>- {totalDiscount.toLocaleString('ru-RU')} ₽</span>
          </div>
          <button className="cart-summary__button">Proceed to checkout</button>
        </div>
      </div>
    </div>
  );
};