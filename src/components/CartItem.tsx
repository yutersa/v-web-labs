import { useState } from 'react';
import type { CartItem as CartItemType } from '../store/types';

interface CartItemProps {
  item: CartItemType;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onToggleSelect: () => void;
}

export const CartItem = ({ item, onRemove, onIncrease, onDecrease, onToggleSelect }: CartItemProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="cart-item" data-product-id={item.id}>
      <div className="cart-item__image-container">
        <img src={item.image} alt={item.title} className="cart-item__image" />
        <label className="custom-checkbox on-image-checkbox">
          <input
            type="checkbox"
            className="cart-item-checkbox"
            checked={item.isSelected}
            onChange={onToggleSelect}
          />
          <span></span>
        </label>
      </div>

      <div className="cart-item__details">
        <h3 className="cart-item__title">{item.title}</h3>
        <div className="cart-item__actions">
          <button
            className={`cart-item__action-btn cart-item__fav-btn ${isLiked ? 'is-liked' : ''}`}
            onClick={() => setIsLiked(!isLiked)}
          >
            <img src={isLiked ? '/liked.svg' : '/unliked.svg'} alt="В избранное" />
          </button>
          <button
            className="cart-item__action-btn"
            data-action="delete-item"
            onClick={onRemove}
          >
            <img src="/delete-icon.svg" alt="Удалить" />
          </button>
          <button className="cart-item__buy-btn">Buy</button>
        </div>
      </div>

      <div className="cart-item__price-section">
        <div className="cart-item__price">
          <div className="cart-item__current-price-wrapper">
            {item.oldPrice && (
              <img src="/sale.svg" alt="Скидка" className="price-icon" />
            )}
            {item.price}
          </div>
          {item.oldPrice && <s className="cart-item__old-price">{item.oldPrice}</s>}
        </div>
      </div>

      <div className="cart-item__quantity-selector">
        <button
          className="quantity-btn"
          data-action="decrease"
          onClick={onDecrease}
        >
          -
        </button>
        <div className="quantity-input">{item.quantity}</div>
        <button
          className="quantity-btn"
          data-action="increase"
          onClick={onIncrease}
        >
          +
        </button>
      </div>
    </div>
  );
};