interface Product {
  id: string;
  title: string;
  price: string;
  oldPrice: string | null;
  image: string;
}

interface ProductsData {
  [key: string]: Product[];
}

const productsData: ProductsData = {
  hoodies: [
    { id: "h1", title: "Худи с принтом", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
    { id: "h2", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "h3", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "h4", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "h5", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "h6", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  ],
  shorts: [
    { id: "s1", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
    { id: "s2", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
    { id: "s3", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
    { id: "s4", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "s5", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
    { id: "s6", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  ],
};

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

function createProductCard(product: Product): HTMLElement {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.productId = product.id;

  const imageContainer = document.createElement('div');
  imageContainer.className = 'product-card__image-container';

  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.title;
  image.className = 'product-card__image';

  const favoriteBtn = document.createElement('button');
  favoriteBtn.className = 'favorite-btn';
  const favoriteIcon = document.createElement('img');
  favoriteIcon.src = '/unliked.svg';
  favoriteIcon.alt = 'Добавить в избранное';
  favoriteBtn.appendChild(favoriteIcon);

  const infoContainer = document.createElement('div');
  infoContainer.className = 'product-card__info';

  const priceP = document.createElement('p');
  priceP.className = 'product-card__price';

  if (product.oldPrice) {
    const saleIcon = document.createElement('img');
    saleIcon.src = '/sale.svg';
    saleIcon.alt = 'Скидка';
    saleIcon.className = 'price-icon';
    priceP.appendChild(saleIcon);
    priceP.appendChild(document.createTextNode(` ${product.price} `));
    const oldPriceS = document.createElement('s');
    oldPriceS.textContent = product.oldPrice;
    priceP.appendChild(oldPriceS);
  } else {
    priceP.textContent = product.price;
  }

  const titleH3 = document.createElement('h3');
  titleH3.className = 'product-card__title';
  titleH3.textContent = product.title;

  const cartButton = document.createElement('button');
  cartButton.className = 'add-to-cart-btn';
  cartButton.textContent = 'В корзину';

  imageContainer.appendChild(image);
  imageContainer.appendChild(favoriteBtn);
  infoContainer.appendChild(priceP);
  infoContainer.appendChild(titleH3);
  infoContainer.appendChild(cartButton);
  card.appendChild(imageContainer);
  card.appendChild(infoContainer);

  return card;
}

function updateCartButtonsState(): void {
  const cart = getCart();
  const cartIds = cart.map(item => item.id);
  
  const allButtons = document.querySelectorAll<HTMLButtonElement>('.add-to-cart-btn');
  allButtons.forEach(button => {
    const card = button.closest('.product-card');
    if (card instanceof HTMLElement && card.dataset.productId) {
      if (cartIds.includes(card.dataset.productId)) {
        button.textContent = 'В корзине';
        button.classList.add('in-cart');
        button.disabled = true;
      }
    }
  });
}

function populateGrids(): void {
  const hoodiesGrid = document.getElementById('hoodies-grid');
  if (hoodiesGrid) {
    productsData.hoodies.forEach(product => {
      hoodiesGrid.appendChild(createProductCard(product));
    });
  }

  const shortsGrid = document.getElementById('shorts-grid');
  if (shortsGrid) {
    productsData.shorts.forEach(product => {
      shortsGrid.appendChild(createProductCard(product));
    });
  }
  updateCartButtonsState();
}

function handleAddToCart(productId: string): void {
    if (!productId) return;

    const allProducts = [...productsData.hoodies, ...productsData.shorts];
    const productToAdd = allProducts.find(p => p.id === productId);
    
    if (productToAdd) {
        const cart = getCart();
        const existingItem = cart.find(item => item.id === productId);

        if (!existingItem) {
            cart.push({ ...productToAdd, quantity: 1 });
            saveCart(cart);
            updateCartButtonsState();
        }
    }
}


function handleToggleFavorite(event: Event): void {
  const target = event.target as HTMLElement;
  const button = target.closest('.favorite-btn, .cart-item__fav-btn');
  if (button) {
    const icon = button.querySelector('img');
    if (icon) {
      const isLiked = button.classList.toggle('is-liked');
      icon.src = isLiked ? '/liked.svg' : '/unliked.svg';
    }
  }
}

function createSearchResultItem(product: Product): HTMLElement {
    const item = document.createElement('div');
    item.className = 'search-result-item';

    const title = document.createElement('span');
    title.textContent = `${product.title} - ${product.price}`;
    
    const actions = document.createElement('div');
    actions.className = 'search-result-actions';
    const favBtn = document.createElement('button');
    favBtn.innerHTML = `<img src="/liked.svg" alt="Избранное">`;
    const cartBtn = document.createElement('button');
    cartBtn.innerHTML = `<img src="/cart.svg" alt="В корзину">`;
    cartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAddToCart(product.id);
        cartBtn.textContent = '✓';
        cartBtn.disabled = true;
    });
    
    actions.append(favBtn, cartBtn);
    item.append(title, actions);
    return item;
}

function handleSearch(input: HTMLInputElement, resultsContainer: HTMLElement): void {
    const searchTerm = input.value.toLowerCase().trim();
    resultsContainer.innerHTML = '';

    if (searchTerm.length === 0) {
        resultsContainer.style.display = 'none';
        return;
    }

    const allProducts = [...productsData.hoodies, ...productsData.shorts];
    const filteredProducts = allProducts.filter(p => p.title.toLowerCase().includes(searchTerm));

    if (filteredProducts.length > 0) {
        filteredProducts.forEach(product => {
            const item = createSearchResultItem(product);
            resultsContainer.appendChild(item);
        });
        resultsContainer.style.display = 'block';
    } else {
        resultsContainer.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateGrids();

    const searchWrapper = document.querySelector('.header__container .search-bar-wrapper');
    const mobileSearchWrapper = document.querySelector('.mobile-search-wrapper .search-bar-wrapper');
    const searchInput = document.getElementById('searchInput') as HTMLInputElement;
    const mobileSearchInput = document.getElementById('mobileSearchInput') as HTMLInputElement;
    const searchResults = document.getElementById('search-results') as HTMLElement;
    const mobileSearchResults = document.getElementById('mobile-search-results') as HTMLElement;

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', () => handleSearch(searchInput, searchResults));
    }
    if (mobileSearchInput && mobileSearchResults) {
        mobileSearchInput.addEventListener('input', () => handleSearch(mobileSearchInput, mobileSearchResults));
    }
    
    document.body.addEventListener('click', (event: MouseEvent) => {
        const target = event.target as HTMLElement;

        if (target.classList.contains('add-to-cart-btn')) {
            const card = target.closest('.product-card') as HTMLElement;
            handleAddToCart(card.dataset.productId || '');
        }
        
        handleToggleFavorite(event);

        if (!searchWrapper?.contains(target)) {
            searchResults.style.display = 'none';
        }
        if (!mobileSearchWrapper?.contains(target)) {
            mobileSearchResults.style.display = 'none';
        }
    });
});