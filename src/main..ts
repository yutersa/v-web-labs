interface Product {
  title: string;
  price: string;
  oldPrice: string | null;
}

interface ProductsData {
  [key: string]: Product[];
}

const productsData: ProductsData = {
  hoodies: [
    { title: "Худи с принтом", price: "999 ₽", oldPrice: "1199 ₽" },
    { title: "Худи с принтом", price: "1199 ₽", oldPrice: null },
    { title: "Худи с принтом", price: "1199 ₽", oldPrice: null },
    { title: "Худи с принтом", price: "1199 ₽", oldPrice: null },
    { title: "Худи с принтом", price: "1199 ₽", oldPrice: null },
    { title: "Худи с принтом", price: "1199 ₽", oldPrice: null },
  ],
  shorts: [
    { title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽" },
    { title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽" },
    { title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽" },
    { title: "Широкие шорты", price: "1199 ₽", oldPrice: null },
    { title: "Широкие шорты", price: "1199 ₽", oldPrice: null },
    { title: "Широкие шорты", price: "1199 ₽", oldPrice: null },
  ],
};

function createProductCard({ title, price, oldPrice }: Product): HTMLElement {
  const card = document.createElement('article');
  card.className = 'product-card';

  const imageContainer = document.createElement('div');
  imageContainer.className = 'product-card__image-container';

  const image = document.createElement('img');
  image.src = '';
  image.alt = title;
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

  if (oldPrice) {
    const saleIcon = document.createElement('img');
    saleIcon.src = '/sale.svg';
    saleIcon.alt = 'Скидка';
    saleIcon.className = 'price-icon';
    priceP.appendChild(saleIcon);

    priceP.appendChild(document.createTextNode(` ${price} `));

    const oldPriceS = document.createElement('s');
    oldPriceS.textContent = oldPrice;
    priceP.appendChild(oldPriceS);
  } else {
    priceP.textContent = price;
  }

  const titleH3 = document.createElement('h3');
  titleH3.className = 'product-card__title';
  titleH3.textContent = title;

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
}

function handleAddToCart(event: Event): void {
  const target = event.target as HTMLElement;
  if (target.classList.contains('add-to-cart-btn')) {
    const button = target as HTMLButtonElement;
    if (!button.disabled) {
      button.textContent = 'В корзине';
      button.classList.add('in-cart');
      button.disabled = true;
    }
  }
}

function handleToggleFavorite(event: Event): void {
  const target = event.target as HTMLElement;
  const button = target.closest('.favorite-btn');
  if (button) {
    const icon = button.querySelector('img');
    if (icon) {
      const isLiked = button.classList.toggle('is-liked');
      icon.src = isLiked ? '/liked.svg' : '/unliked.svg';
    }
  }
}

function handleSearch(event: Event): void {
  const input = event.target as HTMLInputElement;
  const searchTerm = input.value.toLowerCase().trim();
  const allCards = document.querySelectorAll<HTMLElement>('.product-card');

  allCards.forEach(card => {
    const titleElement = card.querySelector<HTMLElement>('.product-card__title');
    if (titleElement && titleElement.textContent) {
      const title = titleElement.textContent.toLowerCase();
      if (title.includes(searchTerm)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  populateGrids();

  const searchInputs = [
    document.getElementById('searchInput'),
    document.getElementById('mobileSearchInput')
  ];

  searchInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', handleSearch);
    }
  });

  document.body.addEventListener('click', (event: MouseEvent) => {
    handleAddToCart(event);
    handleToggleFavorite(event);
  });
});