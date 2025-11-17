interface Product {
  id: string;
  title: string;
  price: string;
  oldPrice: string | null;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

function getCart(): CartItem[] {
  const cartJson = localStorage.getItem('cart');
  return cartJson ? JSON.parse(cartJson) : [];
}

function saveCart(cart: CartItem[]): void {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace('₽', '').replace(/\s/g, ''));
}

function updateCartSummary(): void {
  const summaryTotalProductsText = document.getElementById('summary-total-products-text') as HTMLSpanElement;
  const summaryProductsCount = document.getElementById('summary-products-count') as HTMLSpanElement;
  const summaryProductsPrice = document.getElementById('summary-products-price') as HTMLSpanElement;
  const summaryDiscountPrice = document.getElementById('summary-discount-price') as HTMLSpanElement;
  
  if (!summaryTotalProductsText || !summaryProductsCount || !summaryProductsPrice || !summaryDiscountPrice) return;

  const allCartItems = getCart();
  const selectedCheckboxes = document.querySelectorAll<HTMLInputElement>('.cart-item-checkbox:checked');
  
  const selectedIds = Array.from(selectedCheckboxes).map(cb => {
    return (cb.closest('.cart-item') as HTMLElement)?.dataset.productId;
  }).filter(id => id !== undefined);

  const selectedItems = allCartItems.filter(item => selectedIds.includes(item.id));

  let totalProducts = 0;
  let totalPrice = 0;
  let totalDiscount = 0;

  selectedItems.forEach(item => {
    const itemPrice = parsePrice(item.price);
    const itemOldPrice = item.oldPrice ? parsePrice(item.oldPrice) : itemPrice;
    
    totalProducts += item.quantity;
    totalPrice += itemPrice * item.quantity;
    totalDiscount += (itemOldPrice - itemPrice) * item.quantity;
  });

  const productsLabel = totalProducts === 1 ? 'Product' : 'Products';
  summaryTotalProductsText.textContent = `${totalProducts} ${productsLabel}`;
  summaryProductsCount.textContent = totalProducts.toString();
  summaryProductsPrice.textContent = `${totalPrice.toLocaleString('ru-RU')} ₽`;
  summaryDiscountPrice.textContent = `- ${totalDiscount.toLocaleString('ru-RU')} ₽`;
}

function createCartItemElement(item: CartItem): HTMLElement {
  const itemElement = document.createElement('div');
  itemElement.className = 'cart-item';
  itemElement.dataset.productId = item.id;

  const imageContainer = document.createElement('div');
  imageContainer.className = 'cart-item__image-container';
  const image = document.createElement('img');
  image.src = item.image;
  image.alt = item.title;
  image.className = 'cart-item__image';
  
  const checkboxLabel = document.createElement('label');
  checkboxLabel.className = 'custom-checkbox on-image-checkbox';
  const checkboxInput = document.createElement('input');
  checkboxInput.type = 'checkbox';
  checkboxInput.className = 'cart-item-checkbox';
  const checkboxSpan = document.createElement('span');
  checkboxLabel.append(checkboxInput, checkboxSpan);
  
  imageContainer.append(image, checkboxLabel);

  const details = document.createElement('div');
  details.className = 'cart-item__details';
  const title = document.createElement('h3');
  title.className = 'cart-item__title';
  title.textContent = item.title;
  
  const actions = document.createElement('div');
  actions.className = 'cart-item__actions';
  const favBtn = document.createElement('button');
  favBtn.className = 'cart-item__action-btn cart-item__fav-btn';
  const favIcon = document.createElement('img');
  favIcon.src = '/unliked.svg';
  favIcon.alt = 'В избранное';
  favBtn.appendChild(favIcon);
  
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'cart-item__action-btn';
  deleteBtn.dataset.action = 'delete-item';
  const deleteIcon = document.createElement('img');
  deleteIcon.src = '/delete-icon.svg';
  deleteIcon.alt = 'Удалить';
  deleteBtn.appendChild(deleteIcon);
  
  const buyBtn = document.createElement('button');
  buyBtn.className = 'cart-item__buy-btn';
  buyBtn.textContent = 'Buy';
  actions.append(favBtn, deleteBtn, buyBtn);
  details.append(title, actions);

  const priceSection = document.createElement('div');
  priceSection.className = 'cart-item__price-section';
  const priceP = document.createElement('div');
  priceP.className = 'cart-item__price';
  
  const currentPriceWrapper = document.createElement('div');
  currentPriceWrapper.className = 'cart-item__current-price-wrapper';
  if (item.oldPrice) {
    const saleIcon = document.createElement('img');
    saleIcon.src = '/sale.svg';
    saleIcon.alt = 'Скидка';
    saleIcon.className = 'price-icon';
    currentPriceWrapper.appendChild(saleIcon);
  }
  currentPriceWrapper.appendChild(document.createTextNode(item.price));
  priceP.appendChild(currentPriceWrapper);

  if (item.oldPrice) {
    const oldPriceS = document.createElement('s');
    oldPriceS.className = 'cart-item__old-price';
    oldPriceS.textContent = item.oldPrice;
    priceP.appendChild(oldPriceS);
  }
  priceSection.appendChild(priceP);

  const quantitySelector = document.createElement('div');
  quantitySelector.className = 'cart-item__quantity-selector';
  const decreaseBtn = document.createElement('button');
  decreaseBtn.className = 'quantity-btn';
  decreaseBtn.dataset.action = 'decrease';
  decreaseBtn.textContent = '-';
  const quantityInput = document.createElement('div');
  quantityInput.className = 'quantity-input';
  quantityInput.textContent = item.quantity.toString();
  const increaseBtn = document.createElement('button');
  increaseBtn.className = 'quantity-btn';
  increaseBtn.dataset.action = 'increase';
  increaseBtn.textContent = '+';
  quantitySelector.append(decreaseBtn, quantityInput, increaseBtn);

  itemElement.append(imageContainer, details, priceSection, quantitySelector);
  return itemElement;
}

function renderCart(): void {
  const cartItemsList = document.getElementById('cart-items-list');
  if (!cartItemsList) return;

  const cart = getCart();
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'cart-empty-message';
    emptyMessage.textContent = 'Ваша корзина пуста.';
    cartItemsList.appendChild(emptyMessage);
  } else {
    cart.forEach(item => {
      const itemElement = createCartItemElement(item);
      cartItemsList.appendChild(itemElement);
    });
  }
  updateCartSummary();
}

function handleQuantityChange(productId: string, action: 'increase' | 'decrease'): void {
  const cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === productId);

  if (itemIndex > -1) {
    if (action === 'increase' && cart[itemIndex].quantity < 10) {
      cart[itemIndex].quantity++;
    } else if (action === 'decrease' && cart[itemIndex].quantity > 1) {
      cart[itemIndex].quantity--;
    }
    saveCart(cart);
    renderCart();
  }
}

function handleDeleteItem(productId: string): void {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
}

function handleClearCart(): void {
    saveCart([]);
    renderCart();
}

function handleToggleFavorite(button: HTMLElement): void {
  const icon = button.querySelector('img');
  if (icon) {
    const isLiked = button.classList.toggle('is-liked');
    icon.src = isLiked ? '/liked.svg' : '/unliked.svg';
  }
}

function handleSelectAll(masterCheckbox: HTMLInputElement): void {
  const allCheckboxes = document.querySelectorAll<HTMLInputElement>('.cart-item-checkbox');
  allCheckboxes.forEach(checkbox => {
    checkbox.checked = masterCheckbox.checked;
  });
  updateCartSummary();
}

document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  const cartContainer = document.querySelector('.cart-items-container');
  const selectAllCheckbox = document.getElementById('selectAllCheckbox') as HTMLInputElement;
  const clearCartBtn = document.querySelector('.clear-cart-btn');

  cartContainer?.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.matches('.cart-item-checkbox')) {
        updateCartSummary();
    }
  });

  cartContainer?.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const button = target.closest('button');
    if (!button) return;

    if (button.classList.contains('cart-item__fav-btn')) {
        handleToggleFavorite(button);
        return;
    }

    const action = button.dataset.action as 'increase' | 'decrease' | 'delete-item';
    const itemElement = button.closest('.cart-item') as HTMLElement;
    const productId = itemElement?.dataset.productId;

    if (!productId) return;
    
    if (action === 'increase' || action === 'decrease') {
      handleQuantityChange(productId, action);
    } else if (action === 'delete-item') {
      handleDeleteItem(productId);
    }
  });

  clearCartBtn?.addEventListener('click', handleClearCart);
  selectAllCheckbox?.addEventListener('change', () => handleSelectAll(selectAllCheckbox));
});