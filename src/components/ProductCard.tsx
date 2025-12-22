import { useState } from 'react';
import type { Product } from '../store/types';

interface ProductCardProps {
  product: Product;
  isInCart: boolean;
  onAdd: () => void;
}

export const ProductCard = ({ product, isInCart, onAdd }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <article className="product-card" data-product-id={product.id}>
      <div className="product-card__image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
        />
        <button
          className={`favorite-btn ${isLiked ? 'is-liked' : ''}`}
          onClick={() => setIsLiked(!isLiked)}
        >
          <img src={isLiked ? '/liked.svg' : '/unliked.svg'} alt="Добавить в избранное" />
        </button>
      </div>

      <div className="product-card__info">
        <p className="product-card__price">
          {product.oldPrice && (
            <img src="/sale.svg" alt="Скидка" className="price-icon" />
          )}
          {product.oldPrice && ' '}
          {product.price}
          {product.oldPrice && <s>{product.oldPrice}</s>}
        </p>

        <h3 className="product-card__title">{product.title}</h3>

        <button
          className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
          onClick={onAdd}
          disabled={isInCart}
        >
          {isInCart ? 'В корзине' : 'В корзину'}
        </button>
      </div>
    </article>
  );
};