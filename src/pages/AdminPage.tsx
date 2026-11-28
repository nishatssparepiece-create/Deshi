import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Package,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { orderService } from '../services/orderService';
import { productService } from '../services/productService';
import type { CategorySlug, Order, OrderStatus, Product } from '../types';
import { formatDateBD, formatPrice, slugify } from '../utils/format';
import { useSEO } from '../utils/seo';

/**
 * ADMIN PASSCODE (Demo only)
 * PRODUCTION AUTH PLUG-IN POINT:
 * Replace this passcode check with Firebase Authentication + admin custom claims
 * (`user.getIdTokenResult().claims.admin === true`) enforced by Firestore security rules.
 */
const DEMO_ADMIN_PASSCODE = 'deshi2025';
const ADMIN_SESSION_KEY = 'deshi_admin_unlocked_v1';

const ORDER_STATUSES: OrderStatus[] = [
  'Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const DEFAULT_IMAGE_FALLBACK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuANjC0FiOJkQXWmHLRpFkjwRkmb41UkcnoXodBUkvW8qpYS9_sgo1rCDc4fnCWBFwt_JWnfCuxc0qQxhVaUxCj72s4x1saF30cUHxBoyHTw8umWvAv1IZGApwz_cXhfIORdKvK2d3aoBSyRwaY3o7IUe0h96tbJt7AvGkF77R33znQX3-nv8yNr3Xmnh7rHXpVxnvXEe9pJ7H5qGZmcepDd61Cgn0QhDTG1YIzEOn5l';

interface ProductFormState {
  name: string;
  slug: string;
  category: CategorySlug;
  price: string;
  compareAtPrice: string;
  stock: string;
  description: string;
  material: string;
  dimensions: string;
  care: string;
  artisanNote: string;
  image1: string;
  image2: string;
  image3: string;
  tags: string;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
}

function emptyProductForm(): ProductFormState {
  return {
    name: '',
    slug: '',
    category: 'bags',
    price: '1250',
    compareAtPrice: '',
    stock: '15',
    description: '',
    material: '100% natural golden Tossa jute with organic cotton twill lining',
    dimensions: '36 × 30 × 12 cm',
    care: 'Spot clean gently with a damp cloth and air dry in shade.',
    artisanNote: 'Handcrafted by our partner women weavers in Jamalpur.',
    image1: DEFAULT_IMAGE_FALLBACK,
    image2: DEFAULT_IMAGE_FALLBACK,
    image3: DEFAULT_IMAGE_FALLBACK,
    tags: 'jute, handwoven, sustainable',
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  };
}

function productToForm(p: Product): ProductFormState {
  return {
    name: p.name,
    slug: p.slug,
    category: p.category,
    price: String(p.price),
    compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : '',
    stock: String(p.stock),
    description: p.description,
    material: p.details.material,
    dimensions: p.details.dimensions,
    care: p.details.care,
    artisanNote: p.artisanNote,
    image1: p.images[0],
    image2: p.images[1],
    image3: p.images[2],
    tags: p.tags.join(', '),
    isNew: p.isNew,
    isBestSeller: p.isBestSeller,
    isFeatured: p.isFeatured,
  };
}

export default function AdminPage() {
  useSEO({
    title: 'Admin Dashboard | DESHI',
    description: 'Internal DESHI store management console.',
    noindex: true,
  });

  const { state, products, refreshProducts, refreshOrders, showToast } = useStore();
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState('');

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [productQuery, setProductQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [formState, setFormState] = useState<ProductFormState>(() => emptyProductForm());
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === DEMO_ADMIN_PASSCODE) {
      setUnlocked(true);
      setPassError('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // Ignore
      }
    } else {
      setPassError('Incorrect passcode. Please try again.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasscode('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const totalRevenue = useMemo(
    () =>
      state.orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [state.orders]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 5),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
    );
  }, [products, productQuery]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return state.orders;
    return state.orders.filter((o) => o.status === orderStatusFilter);
  }, [state.orders, orderStatusFilter]);

  const openAddModal = () => {
    setEditingProductId(null);
    setFormState(emptyProductForm());
    setProductModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProductId(product.id);
    setFormState(productToForm(product));
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Math.max(0, Number(formState.price) || 0);
    const parsedCompare = formState.compareAtPrice.trim()
      ? Number(formState.compareAtPrice)
      : undefined;
    const parsedStock = Math.max(0, Math.floor(Number(formState.stock) || 0));

    if (!formState.name.trim() || parsedPrice <= 0) {
      showToast('Please enter a valid product name and price.', 'error');
      return;
    }

    const cleanSlug = slugify(formState.slug || formState.name) || `deshi-item-${Date.now()}`;
    const img1 = formState.image1.trim() || DEFAULT_IMAGE_FALLBACK;
    const img2 = formState.image2.trim() || img1;
    const img3 = formState.image3.trim() || img1;

    const payload: Omit<Product, 'id'> = {
      name: formState.name.trim(),
      slug: cleanSlug,
      category: formState.category,
      price: parsedPrice,
      compareAtPrice:
        parsedCompare && parsedCompare > parsedPrice ? parsedCompare : undefined,
      description:
        formState.description.trim() ||
        'Thoughtfully handwoven Bangladeshi jute piece crafted for everyday living.',
      details: {
        material: formState.material.trim(),
        dimensions: formState.dimensions.trim(),
        care: formState.care.trim(),
      },
      artisanNote: formState.artisanNote.trim(),
      images: [img1, img2, img3],
      tags: formState.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      stock: parsedStock,
      rating: 4.9,
      reviewCount: 0,
      isNew: formState.isNew,
      isBestSeller: formState.isBestSeller,
      isFeatured: formState.isFeatured,
    };

    if (editingProductId) {
      const existing = productService.getProductById(editingProductId);
      productService.updateProduct(editingProductId, {
        ...payload,
        rating: existing?.rating ?? 4.9,
        reviewCount: existing?.reviewCount ?? 0,
      });
      showToast(`Updated ${payload.name}.`, 'success');
    } else {
      productService.createProduct(payload);
      showToast(`Added ${payload.name} to catalog.`, 'success');
    }

    refreshProducts();
    setProductModalOpen(false);
  };

  const handleDeleteProduct = (product: Product) => {
    productService.deleteProduct(product.id);
    refreshProducts();
    setDeleteConfirmId(null);
    showToast(`Deleted ${product.name}.`, 'info');
  };

  const handleStatusChange = (orderId: string, nextStatus: OrderStatus) => {
    const updated = orderService.updateOrderStatus(orderId, nextStatus);
    if (updated) {
      refreshOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(updated);
      }
      showToast(`Order ${orderId} updated to ${nextStatus}.`, 'success');
    }
  };

  if (!unlocked) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E8DFD0] p-8 rounded-[2px]">
          <div className="w-11 h-11 rounded-full bg-[#F3EDE2] text-[#3B2A1E] flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6A5C] font-semibold mb-1.5">
            Internal Console
          </p>
          <h1 className="font-serif text-3xl text-[#3B2A1E] mb-2">DESHI Atelier Admin</h1>
          <p className="text-xs text-[#7A6A5C] mb-6 leading-relaxed">
            Enter the management passcode to inspect inventory, update prices, and process orders.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
              />
            </div>
            {passError && <p className="text-xs text-[#C2603A]">{passError}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
            >
              Unlock Console
            </button>
          </form>

          <p className="mt-5 pt-4 border-t border-[#E8DFD0] text-[11px] text-[#7A6A5C]">
            Demo passcode: <code className="px-1.5 py-0.5 bg-[#F3EDE2] text-[#3B2A1E]">deshi2025</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-12">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8DFD0] mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#2F5D50] font-semibold mb-1">
            Internal Storefront Management
          </p>
          <h1 className="font-serif text-3xl text-[#3B2A1E]">DESHI Atelier Console</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#2F5D50] text-[#FAF7F2] text-xs font-medium rounded-[2px] hover:bg-[#3B2A1E] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
          <button
            type="button"
            onClick={handleLock}
            className="px-4 py-2.5 border border-[#E8DFD0] bg-[#FFFFFF] text-xs font-medium text-[#3B2A1E] hover:border-[#3B2A1E] rounded-[2px] transition-colors"
          >
            Lock Session
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFD0] mb-8">
        {(['overview', 'products', 'orders'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium capitalize border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-[#2F5D50] text-[#2F5D50]'
                : 'border-transparent text-[#7A6A5C] hover:text-[#3B2A1E]'
            }`}
          >
            {tab}
            {tab === 'products' && ` (${products.length})`}
            {tab === 'orders' && ` (${state.orders.length})`}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-5 rounded-[2px]">
              <div className="flex items-center justify-between text-[#7A6A5C] mb-2">
                <span className="text-xs uppercase tracking-wider">Total Revenue</span>
                <TrendingUp className="w-4 h-4 text-[#2F5D50]" />
              </div>
              <p className="font-serif text-3xl text-[#3B2A1E] tabular-nums">
                {formatPrice(totalRevenue)}
              </p>
              <p className="text-xs text-[#7A6A5C] mt-1">Excluding cancelled orders</p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-5 rounded-[2px]">
              <div className="flex items-center justify-between text-[#7A6A5C] mb-2">
                <span className="text-xs uppercase tracking-wider">Orders</span>
                <Package className="w-4 h-4 text-[#B8935A]" />
              </div>
              <p className="font-serif text-3xl text-[#3B2A1E] tabular-nums">
                {state.orders.length}
              </p>
              <p className="text-xs text-[#7A6A5C] mt-1">
                {state.orders.filter((o) => o.status === 'Placed').length} awaiting confirmation
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-5 rounded-[2px]">
              <div className="flex items-center justify-between text-[#7A6A5C] mb-2">
                <span className="text-xs uppercase tracking-wider">Catalog SKUs</span>
                <ShoppingBag className="w-4 h-4 text-[#3B2A1E]" />
              </div>
              <p className="font-serif text-3xl text-[#3B2A1E] tabular-nums">{products.length}</p>
              <p className="text-xs text-[#7A6A5C] mt-1">Across 4 lifestyle categories</p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-5 rounded-[2px]">
              <div className="flex items-center justify-between text-[#7A6A5C] mb-2">
                <span className="text-xs uppercase tracking-wider">Low Stock Alerts</span>
                <AlertTriangle className="w-4 h-4 text-[#C2603A]" />
              </div>
              <p className="font-serif text-3xl text-[#C2603A] tabular-nums">
                {lowStockProducts.length}
              </p>
              <p className="text-xs text-[#7A6A5C] mt-1">Items with 5 or fewer units left</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DFD0] p-6 rounded-[2px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-2xl text-[#3B2A1E]">Recent Orders</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-[#2F5D50] font-medium hover:underline"
                >
                  Manage All →
                </button>
              </div>
              <div className="divide-y divide-[#E8DFD0]">
                {state.orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#3B2A1E]">
                        {order.id} · {order.customer.name}
                      </p>
                      <p className="text-xs text-[#7A6A5C]">
                        {order.address.district} · {formatDateBD(order.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 text-xs bg-[#F3EDE2] border border-[#E8DFD0] rounded-[2px]">
                        {order.status}
                      </span>
                      <span className="font-semibold tabular-nums">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8DFD0] p-6 rounded-[2px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-2xl text-[#3B2A1E]">Low Stock Watch</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="text-xs text-[#2F5D50] font-medium hover:underline"
                >
                  Edit Stock →
                </button>
              </div>
              {lowStockProducts.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#7A6A5C]">
                  <CheckCircle2 className="w-6 h-6 text-[#2F5D50] mx-auto mb-2" />
                  All products are well stocked.
                </div>
              ) : (
                <div className="divide-y divide-[#E8DFD0]">
                  {lowStockProducts.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-12 bg-[#F3EDE2] shrink-0 overflow-hidden rounded-[2px]">
                          <SafeImage
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#3B2A1E] truncate">{item.name}</p>
                          <p className="text-xs text-[#7A6A5C]">{formatPrice(item.price)}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="px-2.5 py-1 text-xs font-medium bg-[#C2603A]/10 text-[#C2603A] border border-[#C2603A]/30 rounded-[2px] shrink-0"
                      >
                        {item.stock} left
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#7A6A5C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="Filter products by name or category..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
              />
            </div>
            <p className="text-xs text-[#7A6A5C]">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8DFD0] bg-[#F3EDE2]/60 text-[11px] uppercase tracking-wider text-[#7A6A5C]">
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Badges</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFD0] text-sm">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAF7F2]/60">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-14 bg-[#F3EDE2] shrink-0 overflow-hidden rounded-[2px]">
                          <SafeImage
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-[#3B2A1E]">{product.name}</p>
                          <p className="text-xs text-[#7A6A5C]">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#7A6A5C] capitalize">
                      {product.category.replace('-', ' & ')}
                    </td>
                    <td className="py-3 px-4 tabular-nums">
                      <span className="font-medium text-[#3B2A1E]">
                        {formatPrice(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="block text-xs text-[#7A6A5C] line-through">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded-[2px] tabular-nums ${
                          product.stock === 0
                            ? 'bg-[#C2603A]/15 text-[#C2603A]'
                            : product.stock <= 5
                            ? 'bg-[#B8935A]/20 text-[#3B2A1E]'
                            : 'bg-[#2F5D50]/10 text-[#2F5D50]'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <div className="flex flex-wrap gap-1">
                        {product.isNew && (
                          <span className="px-1.5 py-0.5 bg-[#2F5D50] text-white text-[10px] rounded-[2px]">
                            New
                          </span>
                        )}
                        {product.isBestSeller && (
                          <span className="px-1.5 py-0.5 bg-[#B8935A] text-white text-[10px] rounded-[2px]">
                            Best
                          </span>
                        )}
                        {product.isFeatured && (
                          <span className="px-1.5 py-0.5 bg-[#3B2A1E] text-white text-[10px] rounded-[2px]">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          aria-label={`Edit ${product.name}`}
                          className="p-1.5 text-[#3B2A1E] hover:text-[#2F5D50] border border-[#E8DFD0] rounded-[2px]"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        {deleteConfirmId === product.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product)}
                              className="px-2 py-1 text-[11px] bg-[#C2603A] text-white rounded-[2px]"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-2 py-1 text-[11px] border border-[#E8DFD0] rounded-[2px]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="p-1.5 text-[#7A6A5C] hover:text-[#C2603A] border border-[#E8DFD0] rounded-[2px]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOrderStatusFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-[2px] border ${
                  orderStatusFilter === 'all'
                    ? 'bg-[#3B2A1E] text-[#FAF7F2] border-[#3B2A1E]'
                    : 'bg-[#FFFFFF] text-[#3B2A1E] border-[#E8DFD0]'
                }`}
              >
                All ({state.orders.length})
              </button>
              {ORDER_STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setOrderStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-[2px] border ${
                    orderStatusFilter === status
                      ? 'bg-[#2F5D50] text-[#FAF7F2] border-[#2F5D50]'
                      : 'bg-[#FFFFFF] text-[#3B2A1E] border-[#E8DFD0]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8DFD0] bg-[#F3EDE2]/60 text-[11px] uppercase tracking-wider text-[#7A6A5C]">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFD0] text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF7F2]/60">
                    <td className="py-3 px-4 font-semibold text-[#3B2A1E]">
                      {order.id}
                      <span className="block text-[11px] font-normal text-[#7A6A5C]">
                        {formatDateBD(order.createdAt)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-[#3B2A1E] font-medium">{order.customer.name}</p>
                      <p className="text-xs text-[#7A6A5C]">{order.customer.phone}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#7A6A5C]">
                      {order.address.area}, {order.address.district}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className="uppercase font-medium text-[#3B2A1E]">
                        {order.paymentMethod === 'cod' ? 'COD' : 'SSLCommerz'}
                      </span>
                      <span className="block text-[#7A6A5C]">{order.paymentStatus}</span>
                    </td>
                    <td className="py-3 px-4 font-semibold tabular-nums">
                      {formatPrice(order.total)}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        aria-label={`Update status for ${order.id}`}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className="px-2.5 py-1.5 text-xs bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="text-xs font-medium text-[#2F5D50] hover:underline"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A1E]/45 backdrop-blur-xs">
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between pb-4 border-b border-[#E8DFD0] mb-5">
              <div>
                <p className="text-xs text-[#7A6A5C]">Order Record</p>
                <h2 className="font-serif text-2xl text-[#3B2A1E]">{selectedOrder.id}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="p-1.5 text-[#7A6A5C] hover:text-[#3B2A1E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF7F2] p-4 border border-[#E8DFD0] rounded-[2px]">
                <div>
                  <p className="text-xs text-[#7A6A5C] mb-1">Customer</p>
                  <p className="font-medium text-[#3B2A1E]">{selectedOrder.customer.name}</p>
                  <p className="text-xs text-[#7A6A5C]">{selectedOrder.customer.phone}</p>
                  {selectedOrder.customer.email && (
                    <p className="text-xs text-[#7A6A5C]">{selectedOrder.customer.email}</p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-[#7A6A5C] mb-1">Delivery Address</p>
                  <p className="text-xs text-[#3B2A1E] leading-relaxed">
                    {selectedOrder.address.fullAddress}
                  </p>
                  <p className="text-xs text-[#7A6A5C] mt-0.5">
                    {selectedOrder.address.area}, {selectedOrder.address.district},{' '}
                    {selectedOrder.address.division}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5C]">
                  Items Ordered
                </p>
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between gap-3 py-2 border-b border-[#E8DFD0]/70"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-12 bg-[#F3EDE2] overflow-hidden rounded-[2px]">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-[#3B2A1E]">{item.name}</p>
                        <p className="text-xs text-[#7A6A5C]">
                          {item.quantity} × {formatPrice(item.price)}
                        </p>
                      </div>
                    </div>
                    <span className="font-medium tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2 text-xs">
                <div className="flex justify-between text-[#7A6A5C]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#7A6A5C]">
                  <span>Delivery</span>
                  <span className="tabular-nums">{formatPrice(selectedOrder.deliveryCharge)}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#2F5D50]">
                    <span>Discount ({selectedOrder.couponCode})</span>
                    <span className="tabular-nums">-{formatPrice(selectedOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-semibold text-[#3B2A1E] pt-2 border-t border-[#E8DFD0]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A1E]/45 backdrop-blur-xs">
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD0] mb-6">
              <h2 className="font-serif text-2xl text-[#3B2A1E]">
                {editingProductId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                aria-label="Close product form"
                className="p-1.5 text-[#7A6A5C] hover:text-[#3B2A1E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        name: e.target.value,
                        slug: editingProductId ? s.slug : slugify(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={formState.slug}
                    onChange={(e) => setFormState((s) => ({ ...s, slug: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">Category</label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, category: e.target.value as CategorySlug }))
                    }
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Price (৳)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formState.price}
                    onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Stock</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formState.stock}
                    onChange={(e) => setFormState((s) => ({ ...s, stock: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Compare-At Price (৳ optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formState.compareAtPrice}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, compareAtPrice: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formState.tags}
                    onChange={(e) => setFormState((s) => ({ ...s, tags: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Material</label>
                  <input
                    type="text"
                    value={formState.material}
                    onChange={(e) => setFormState((s) => ({ ...s, material: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Dimensions</label>
                  <input
                    type="text"
                    value={formState.dimensions}
                    onChange={(e) => setFormState((s) => ({ ...s, dimensions: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Care</label>
                  <input
                    type="text"
                    value={formState.care}
                    onChange={(e) => setFormState((s) => ({ ...s, care: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Artisan Note</label>
                <input
                  type="text"
                  value={formState.artisanNote}
                  onChange={(e) => setFormState((s) => ({ ...s, artisanNote: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Primary Image URL</label>
                <input
                  type="url"
                  value={formState.image1}
                  onChange={(e) => setFormState((s) => ({ ...s, image1: e.target.value }))}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px]"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-1">
                <label className="inline-flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={formState.isNew}
                    onChange={(e) => setFormState((s) => ({ ...s, isNew: e.target.checked }))}
                  />
                  New Arrival
                </label>
                <label className="inline-flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={formState.isBestSeller}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, isBestSeller: e.target.checked }))
                    }
                  />
                  Best Seller
                </label>
                <label className="inline-flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={formState.isFeatured}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, isFeatured: e.target.checked }))
                    }
                  />
                  Featured
                </label>
              </div>

              <div className="pt-4 border-t border-[#E8DFD0] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-4 py-2.5 border border-[#E8DFD0] text-xs font-medium rounded-[2px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#3B2A1E] text-[#FAF7F2] text-xs font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
                >
                  {editingProductId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
