import React, { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react';
import { getTranslation, type DictionaryKey } from '../i18n/dictionary';
import { authService } from '../services/authService';
import { orderService } from '../services/orderService';
import { productService } from '../services/productService';
import type { CartItem, Language, Order, Product, ToastMessage, User } from '../types';
import { trackAddToCart } from '../utils/analytics';

const CART_STORAGE_KEY = 'deshi_cart_v1';
const WISHLIST_STORAGE_KEY = 'deshi_wishlist_v1';
const LANG_STORAGE_KEY = 'deshi_lang_v1';
const ORDER_NOTES_KEY = 'deshi_order_notes_v1';

export const FREE_DELIVERY_THRESHOLD = 3000;

interface StoreState {
  cart: CartItem[];
  wishlist: string[]; // product ids
  orders: Order[];
  orderNotes: string;
  language: Language;
  user: User | null;
}

type StoreAction =
  | { type: 'ADD_TO_CART'; product: Product; quantity: number }
  | { type: 'REMOVE_FROM_CART'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_ORDER_NOTES'; notes: string }
  | { type: 'TOGGLE_WISHLIST'; productId: string }
  | { type: 'SET_LANGUAGE'; language: Language }
  | { type: 'SET_USER'; user: User | null }
  | { type: 'ADD_ORDER'; order: Order }
  | { type: 'REFRESH_ORDERS'; orders: Order[] };

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLang(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

function loadInitialNotes(): string {
  try {
    return localStorage.getItem(ORDER_NOTES_KEY) ?? '';
  } catch {
    return '';
  }
}

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find((c) => c.product.id === action.product.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((c) =>
            c.product.id === action.product.id
              ? { ...c, quantity: Math.min(c.quantity + action.quantity, Math.max(1, action.product.stock)) }
              : c
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.product, quantity: action.quantity }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((c) => c.product.id !== action.productId),
      };
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((c) => c.product.id !== action.productId),
        };
      }
      return {
        ...state,
        cart: state.cart.map((c) =>
          c.product.id === action.productId ? { ...c, quantity: action.quantity } : c
        ),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [], orderNotes: '' };
    case 'SET_ORDER_NOTES':
      return { ...state, orderNotes: action.notes };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.productId);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
    }
    case 'SET_LANGUAGE':
      return { ...state, language: action.language };
    case 'SET_USER':
      return { ...state, user: action.user };
    case 'ADD_ORDER':
      return { ...state, orders: [action.order, ...state.orders] };
    case 'REFRESH_ORDERS':
      return { ...state, orders: action.orders };
    default:
      return state;
  }
}

interface StoreContextValue {
  state: StoreState;
  products: Product[];
  refreshProducts: () => void;
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  addToCart: (product: Product, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setOrderNotes: (notes: string) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  toggleLanguage: () => void;
  t: (key: DictionaryKey) => string;
  loginUser: (name: string, identifier: string) => User;
  logoutUser: () => void;
  addOrderToState: (order: Order) => void;
  refreshOrders: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, undefined, () => ({
    cart: loadInitialCart(),
    wishlist: loadInitialWishlist(),
    orders: orderService.getAllOrders(),
    orderNotes: loadInitialNotes(),
    language: loadInitialLang(),
    user: authService.getCurrentUser(),
  }));

  const [products, setProducts] = useState<Product[]>(() => productService.getAllProducts());
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore
    }
  }, [state.cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch {
      // Ignore
    }
  }, [state.wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, state.language);
    } catch {
      // Ignore
    }
  }, [state.language]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDER_NOTES_KEY, state.orderNotes);
    } catch {
      // Ignore
    }
  }, [state.orderNotes]);

  const refreshProducts = useCallback(() => {
    setProducts(productService.getAllProducts());
  }, []);

  const refreshOrders = useCallback(() => {
    dispatch({ type: 'REFRESH_ORDERS', orders: orderService.getAllOrders() });
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3000);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1, openDrawer = true) => {
      if (product.stock <= 0) {
        showToast(`${product.name} is currently out of stock.`, 'error');
        return;
      }
      dispatch({ type: 'ADD_TO_CART', product, quantity });
      trackAddToCart(product, quantity);
      showToast(`Added ${product.name} to your bag.`, 'success');
      if (openDrawer) {
        setCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      dispatch({ type: 'REMOVE_FROM_CART', productId });
      showToast('Removed item from your bag.', 'info');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const setOrderNotes = useCallback((notes: string) => {
    dispatch({ type: 'SET_ORDER_NOTES', notes });
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = state.wishlist.includes(product.id);
      dispatch({ type: 'TOGGLE_WISHLIST', productId: product.id });
      showToast(
        exists ? `Removed ${product.name} from wishlist.` : `Saved ${product.name} to wishlist.`,
        exists ? 'info' : 'success'
      );
    },
    [state.wishlist, showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => state.wishlist.includes(productId),
    [state.wishlist]
  );

  const toggleLanguage = useCallback(() => {
    dispatch({
      type: 'SET_LANGUAGE',
      language: state.language === 'en' ? 'bn' : 'en',
    });
  }, [state.language]);

  const t = useCallback(
    (key: DictionaryKey) => getTranslation(state.language, key),
    [state.language]
  );

  const loginUser = useCallback((name: string, identifier: string) => {
    const user = authService.signInOrRegister({ name, identifier });
    dispatch({ type: 'SET_USER', user });
    return user;
  }, []);

  const logoutUser = useCallback(() => {
    authService.signOut();
    dispatch({ type: 'SET_USER', user: null });
    showToast('Signed out of your DESHI account.', 'info');
  }, [showToast]);

  const addOrderToState = useCallback(
    (order: Order) => {
      dispatch({ type: 'ADD_ORDER', order });
      refreshProducts();
    },
    [refreshProducts]
  );

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = state.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        state,
        products,
        refreshProducts,
        cartCount,
        cartSubtotal,
        isCartDrawerOpen,
        setCartDrawerOpen,
        isSearchOpen,
        setSearchOpen,
        toasts,
        showToast,
        dismissToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        setOrderNotes,
        toggleWishlist,
        isInWishlist,
        toggleLanguage,
        t,
        loginUser,
        logoutUser,
        addOrderToState,
        refreshOrders,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
