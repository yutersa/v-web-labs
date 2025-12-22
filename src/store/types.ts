export interface Product {
  id: string;
  title: string;
  price: string;
  oldPrice: string | null;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
  isSelected: boolean;
}

export type State = {
  products: Product[];
  cart: CartItem[];
  searchQuery: string;
  
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, action: 'increase' | 'decrease') => void;
  clearCart: () => void;
  toggleItemSelection: (id: string) => void;
  toggleAllSelection: (isSelected: boolean) => void;
  setSearchQuery: (query: string) => void;
};