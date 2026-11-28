import { CATEGORIES, INITIAL_PRODUCTS } from '../data/products';
import type { CategoryInfo, CategorySlug, Product, ProductReview } from '../types';

const PRODUCTS_STORAGE_KEY = 'deshi_products_v3';
const REVIEWS_STORAGE_KEY = 'deshi_reviews_v1';

/**
 * PRODUCT SERVICE
 * Currently backed by localStorage seeded with src/data/products.ts.
 *
 * FIREBASE FIRESTORE PLUG-IN POINT:
 * Replace the localStorage read/write calls below with Firestore queries:
 *   import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
 *   import { db } from './firebaseConfig';
 *   - getAllProducts() -> getDocs(collection(db, 'products'))
 *   - getProductBySlug(slug) -> query(collection(db, 'products'), where('slug', '==', slug))
 *   - createProduct(data) -> addDoc(collection(db, 'products'), data)
 *   - updateProduct(id, patch) -> updateDoc(doc(db, 'products', id), patch)
 *   - deleteProduct(id) -> deleteDoc(doc(db, 'products', id))
 */

function readProductsFromStorage(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(raw) as Product[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_PRODUCTS;
    }
    return parsed;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

function writeProductsToStorage(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'deshi-01',
    author: 'Nusrat Jahan',
    location: 'Dhanmondi, Dhaka',
    rating: 5,
    title: 'My daily office companion',
    comment: 'Fits my 14-inch laptop, charger, and notebook easily without sagging. The weave feels remarkably sturdy.',
    date: '2026-10-12',
    verified: true,
  },
  {
    id: 'rev-2',
    productId: 'deshi-06',
    author: 'Tanzila Rahman',
    location: 'Banani, Dhaka',
    rating: 5,
    title: 'Zero shedding & rich natural tone',
    comment: 'Ordered two for nursery blankets. Delivered next day in Banani with zero plastic packaging.',
    date: '2026-10-25',
    verified: true,
  },
  {
    id: 'rev-3',
    productId: 'deshi-08',
    author: 'Zubair Ahmed',
    location: 'Khulshi, Chattogram',
    rating: 5,
    title: 'True architectural craftsmanship',
    comment: 'The scalloped edges lay flat right away and ground the entire living room.',
    date: '2026-11-04',
    verified: true,
  },
];

export const productService = {
  getCategories(): CategoryInfo[] {
    return CATEGORIES;
  },

  getCategoryBySlug(slug: CategorySlug): CategoryInfo | undefined {
    return CATEGORIES.find((c) => c.slug === slug);
  },

  getAllProducts(): Product[] {
    return readProductsFromStorage();
  },

  getProductBySlug(slug: string): Product | undefined {
    return readProductsFromStorage().find((p) => p.slug === slug);
  },

  getProductById(id: string): Product | undefined {
    return readProductsFromStorage().find((p) => p.id === id);
  },

  searchProducts(queryText: string): Product[] {
    const q = queryText.trim().toLowerCase();
    if (!q) return [];
    return readProductsFromStorage().filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  },

  getRelatedProducts(product: Product, limit = 4): Product[] {
    const all = readProductsFromStorage();
    const sameCat = all.filter((p) => p.category === product.category && p.id !== product.id);
    if (sameCat.length >= limit) return sameCat.slice(0, limit);
    const others = all.filter((p) => p.category !== product.category && p.id !== product.id);
    return [...sameCat, ...others].slice(0, limit);
  },

  createProduct(product: Omit<Product, 'id'>): Product {
    const all = readProductsFromStorage();
    const created: Product = {
      ...product,
      id: `deshi-${Date.now().toString(36)}`,
    };
    const next = [created, ...all];
    writeProductsToStorage(next);
    return created;
  },

  updateProduct(id: string, patch: Partial<Product>): Product | null {
    const all = readProductsFromStorage();
    const idx = all.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const updated = { ...all[idx], ...patch };
    all[idx] = updated;
    writeProductsToStorage(all);
    return updated;
  },

  deleteProduct(id: string): boolean {
    const all = readProductsFromStorage();
    const next = all.filter((p) => p.id !== id);
    if (next.length === all.length) return false;
    writeProductsToStorage(next);
    return true;
  },

  decrementStock(items: { productId: string; quantity: number }[]): void {
    const all = readProductsFromStorage();
    const updated = all.map((p) => {
      const matched = items.find((i) => i.productId === p.id);
      if (!matched) return p;
      return { ...p, stock: Math.max(0, p.stock - matched.quantity) };
    });
    writeProductsToStorage(updated);
  },

  getReviewsForProduct(productId: string): ProductReview[] {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      const list: ProductReview[] = raw ? JSON.parse(raw) : DEFAULT_REVIEWS;
      if (!raw) {
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(DEFAULT_REVIEWS));
      }
      return list.filter((r) => r.productId === productId);
    } catch {
      return DEFAULT_REVIEWS.filter((r) => r.productId === productId);
    }
  },

  addReview(review: Omit<ProductReview, 'id' | 'date' | 'verified'>): ProductReview {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now().toString(36)}`,
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      const list: ProductReview[] = raw ? JSON.parse(raw) : DEFAULT_REVIEWS;
      const next = [newReview, ...list];
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
    return newReview;
  },
};
