export type CategorySlug = 'bags' | 'home-living' | 'accessories' | 'everyday-essentials';

export interface ProductDetails {
  material: string;
  dimensions: string;
  care: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  description: string;
  details: ProductDetails;
  artisanNote: string;
  images: [string, string, string];
  tags: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  nameBn: string;
  description: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | 'Placed'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'cod' | 'sslcommerz';

export interface OrderAddress {
  division: string;
  district: string;
  area: string;
  fullAddress: string;
  deliveryNotes?: string;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
}

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: OrderCustomer;
  address: OrderAddress;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Pending' | 'Paid';
  transactionId?: string;
  orderNotes?: string;
  expectedDelivery: string;
  userId?: string;
}

export interface User {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  createdAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export type Language = 'en' | 'bn';
